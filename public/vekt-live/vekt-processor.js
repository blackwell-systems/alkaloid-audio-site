// vekt-processor.js: the AudioWorklet that runs the Vekt meter engine (vekt.wasm) on the audio rendering thread.
// The page routes source -> meter -> speakers, so what plays is the meter's OUTPUT: the input with Vekt's TRIM gain stage
// applied (unity by default), as the plugin outputs it. The only thing it sends anywhere is the readings, posted to the
// page at the face's 30 Hz block clock.
//
// processorOptions: { module: WebAssembly.Module }   compiled on the main thread (the worklet scope has no fetch);
//                   or { bytes: ArrayBuffer }         the fallback where a Module cannot be cloned into the worklet.
// port in : { type: 'reset' } | { type: 'clearClip' } | { type: 'active', value } | { type: 'set', key, value }
//           | { type: 'ret', buf }   (a frame buffer handed back by the page, for reuse)
// port out: an ArrayBuffer (transferred): Float32 [ vw_out() readings..., audio seconds ]
//
// No allocation in process(): readings go out in a small pool of pre-allocated buffers that are TRANSFERRED to the
// page and handed back after it reads them. If the page has not returned one yet, that tick is skipped (the page just
// keeps the previous reading; the engine state itself is never skipped).
const Q = 128;

class VektMeterProcessor extends AudioWorkletProcessor {
  constructor(options) {
    super();
    const o = options.processorOptions || {};
    const mod = o.module || new WebAssembly.Module(o.bytes);
    const inst = new WebAssembly.Instance(mod, {});
    this.x = inst.exports;
    if (this.x._initialize) this.x._initialize();
    this.x.vw_create(sampleRate, Q);
    const mem = this.x.memory.buffer;   // fixed size (built without memory growth), so these views stay valid
    this.inL = new Float32Array(mem, this.x.vw_input(0), Q);
    this.inR = new Float32Array(mem, this.x.vw_input(1), Q);
    this.n = this.x.vw_out_count();
    this.out = new Float32Array(mem, this.x.vw_out(), this.n);
    this.poolMax = Math.max(2, Math.min(8192, o.pool | 0 || 4));   // 4 in the page; an offline proof render asks for more
    this.pool = [];
    for (let i = 0; i < this.poolMax; ++i) this.pool.push(new Float32Array(this.n + 1));
    this.tickEvery = sampleRate / 30;
    this.sinceTick = 0;
    this.clock = 0;          // samples of audio-thread time since creation (the clip lamp's auto-clear dwell + the tick clock)
    this.idleTicks = 180;    // start settled: nothing to post until audio arrives
    this.active = true;
    this.port.onmessage = (e) => this.onMessage(e.data);
  }

  onMessage(m) {
    const x = this.x;
    if (m.type === 'ret') { if (m.buf && m.buf.byteLength === 4 * (this.n + 1) && this.pool.length < this.poolMax) this.pool.push(new Float32Array(m.buf)); return; }
    if (m.type === 'reset') { x.vw_reset(); this.post(); }
    else if (m.type === 'clearClip') { x.vw_clear_clip(); this.post(); }
    else if (m.type === 'active') { this.active = !!m.value; }
    else if (m.type === 'set') {
      const v = m.value;
      switch (m.key) {
        case 'tpOversample': x.vw_set_tp_oversample(v); break;
        case 'ballistics':   x.vw_set_ballistics(v); break;
        case 'peakHold':     x.vw_set_peak_hold(v); break;
        case 'rmsWindowMs':  x.vw_set_rms_window_ms(v); break;
        case 'corrSmooth':   x.vw_set_corr_smooth(v); break;
        case 'corrMinHold':  x.vw_set_corr_min_hold(v ? 1 : 0); break;
        case 'clip':         x.vw_set_clip(v.threshDb, v.autoClear ? 1 : 0); break;
        case 'trimDb':       x.vw_set_trim_db(v); break;            // the plugin's TRIM parameter (snapped to 0.01 dB, -60..+12)
        case 'tapPre':       x.vw_set_tap_pre(v ? 1 : 0); break;
      }
    }
  }

  post() {
    const f = this.pool.pop();
    if (!f) return;                       // the page is behind: skip this frame (no allocation, no queue build-up)
    f.set(this.out);
    f[this.n] = this.clock / sampleRate;
    this.port.postMessage(f.buffer, [f.buffer]);
  }

  process(inputs, outputs) {
    const inp = inputs[0], outp = outputs[0];
    const live = this.active && inp && inp.length > 0;
    const n = live ? inp[0].length : Q;
    this.clock += n;                                    // wall time in samples: the face's 30 Hz clock never stops
    if (live) {
      const l = inp[0], r = inp.length > 1 ? inp[1] : inp[0];   // mono is metered as L = R, as in the plugin
      this.inL.set(l); this.inR.set(r);
      this.x.vw_process(n, 1000 * this.clock / sampleRate);   // TRIM is applied IN PLACE: the buffers now hold the output
      for (let c = 0; c < outp.length; ++c) outp[c].set(c === 0 ? this.inL : this.inR);   // play the trimmed audio, as the plugin outputs it
      this.idleTicks = 0;
    } else if (inp && inp.length > 0)
      for (let c = 0; c < outp.length; ++c) outp[c].set(inp[Math.min(c, inp.length - 1)]);   // paused: pass through (silence)
    this.sinceTick += n;
    if (this.sinceTick >= this.tickEvery) {
      this.sinceTick -= this.tickEvery;
      // Paused or ended: no audio is metered (a stopped transport), but the face keeps its clock, exactly as the
      // plugin's face keeps ticking with nothing pulled: ladders and peak markers fall, RMS holds, correlation
      // settles to +1. After ~6 s idle everything has settled, so stop posting until audio returns.
      if (live || this.idleTicks < 180) {
        if (!live) ++this.idleTicks;
        this.x.vw_tick(1000 * this.clock / sampleRate);
        this.post();
      }
    }
    return true;
  }
}

registerProcessor('vekt-meter', VektMeterProcessor);
