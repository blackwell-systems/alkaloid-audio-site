// vekt-live.js: the in-browser Vekt demo on alkaloidaudio.com. The meter ENGINE is the real one (vekt.wasm, running in
// an AudioWorklet: vekt-processor.js); this file only routes audio to it and draws its readings on a canvas, as a
// simplified copy of the Vekt face: the L / R ladders on the STANDARD scale,
// the DR twin rails, the peak glass, CLIP lamps, RMS / TP / PLR / PSR readouts, the correlation strip and the TRIM fader
// (the real gain stage: it changes what you hear, as in the plugin), with each theme's curated look (palette, gem, peak
// marker, segment density, fader head, bay shade) and the site's finish tokens.
//
// Audio never leaves the machine: the file is played from a local object URL, metered locally, nothing is sent.

const OUT = { pkL: 0, pkR: 1, maxL: 2, maxR: 3, clipL: 4, clipR: 5, tpL: 6, tpR: 7, rmsL: 8, rmsR: 9, dr: 10, drL: 11, drR: 12,
              plr: 13, psr: 14, corr: 15, corrMin: 16, ladL: 17, ladR: 18, heldL: 19, heldR: 20 };
const BALLISTICS = 0;   // Fast: the Vekt default
export const VERSION = '3';   // bump with any change to vekt.wasm / the worklet: their URLs carry it, so a cached old file is never mixed with a new one
const OUT_COUNT = 27;          // the reading block this controller understands (vekt.wasm vw_out_count)

// ---- the face's scale + colour math, as the plugin draws it ----
const SP = { lo: -60, hi: 6, knee: -30, fine: 0.70, ticks: [6, 0, -6, -12, -18, -24, -36, -48, -60] };   // STANDARD
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
function dbToNorm(db) {
  const knee = clamp(SP.knee, SP.lo + 0.001, SP.hi - 0.001); db = clamp(db, SP.lo, SP.hi);
  return db >= knee ? (1 - SP.fine) + SP.fine * (db - knee) / (SP.hi - knee) : (1 - SP.fine) * (db - SP.lo) / (knee - SP.lo);
}
function normToDb(n) {
  const knee = clamp(SP.knee, SP.lo + 0.001, SP.hi - 0.001); n = clamp(n, 0, 1);
  return n >= 1 - SP.fine ? knee + (n - (1 - SP.fine)) / SP.fine * (SP.hi - knee) : SP.lo + n / (1 - SP.fine) * (knee - SP.lo);
}
const PALETTES = {
  classic: [[-60, 0x2f9e46], [-18, 0x4fbb4e], [-9, 0xc9c63c], [-3, 0xe8912c], [0, 0xe23b32]],
  warm:    [[-60, 0x3a8f3e], [-18, 0x6fae43], [-9, 0xd4b32f], [-3, 0xe67e22], [0, 0xd83a20]],
  cool:    [[-60, 0x2f9e7a], [-18, 0x45c08f], [-9, 0xbcc63c], [-3, 0xe8912c], [0, 0xe23b4f]],
};
const rgbOf = (h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
function vividSeg(db, stops) {
  if (db <= stops[0][0]) return rgbOf(stops[0][1]);
  for (let i = 1; i < stops.length; ++i) if (db <= stops[i][0]) {
    const t = clamp((db - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]), 0, 1), a = rgbOf(stops[i - 1][1]), b = rgbOf(stops[i][1]);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }
  return rgbOf(stops[stops.length - 1][1]);
}
const brighter = (c, k) => c.map((v) => Math.min(255, v + (255 - v) * k * 0.5 + v * k * 0.5));
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const hex = (h) => rgbOf(parseInt(h.replace('#', ''), 16));

// Peak-glass styles: glassTop, glassMid, glassBottom, innerRim, label, value, valueOver
const GEMS = {
  ruby:     [0x1a090c, 0x0f0607, 0x040202, 0x4a1c22, 0xb67a7d, 0xe85a5f, 0xf2665e],
  sapphire: [0x081728, 0x07101b, 0x030609, 0x1d4e66, 0x779eae, 0x55d4f5, 0x7ee0fb],
  amethyst: [0x180b20, 0x100817, 0x060407, 0x4b285f, 0xaa82b5, 0xd98cff, 0xe6a8ff],
  topaz:    [0x241806, 0x181005, 0x090704, 0x66501b, 0xbea56c, 0xf2bd52, 0xffcf6a],
  emerald:  [0x082818, 0x07160f, 0x030806, 0x1d6a4e, 0x7fb59c, 0x2fe692, 0x7dfabf],
};
// Each theme's curated look: the appearance axes this face draws.
const LOOKS = {
// Fader: handle 'monolith' = the theme's baked head (fader-<theme>.webp), 'classic' = the procedural concave cap; bay =
// the fader-bay shade (Cool 0 / Neutral .34 / Graphite .67 / Black 1); elev = group elevation (Off 0 / Low .25 / High 1).
  'deep-ocean':         { gem: 'sapphire', palette: 'cool',    marker: 'line',    fine: true,  lamp: [0xe83a2f, 0xff8472], handle: 'monolith', bay: 0.34, elev: 0.25 },
  'steel-industrial':   { gem: 'ruby',     palette: 'warm',    marker: 'diamond', fine: false, lamp: [0xd8641e, 0xffc07a], handle: 'monolith', bay: 0.67, elev: 1.0 },
  'ultraviolet':        { gem: 'amethyst', palette: 'classic', marker: 'line',    fine: false, lamp: [0xd8641e, 0xffc07a], handle: 'monolith', bay: 0.34, elev: 1.0 },
  'art-deco':           { gem: 'topaz',    palette: 'classic', marker: 'line',    fine: false, lamp: [0xd8641e, 0xffc07a], handle: 'monolith', bay: 0,    elev: 0 },
  'cyber-jade-circuit': { gem: 'emerald',  palette: 'classic', marker: 'line',    fine: false, lamp: [0xd8641e, 0xffc07a], handle: 'monolith', bay: 0,    elev: 0.25 },
  'black-white':        { gem: 'ruby',     palette: 'classic', marker: 'wedge',   fine: false, lamp: [0xe83a2f, 0xffe0d6], handle: 'classic',  bay: 1.0,  elev: 1.0 },
};

// ---- the drawn face (logical px; the canvas scales it to its CSS width) ----
const LW = 452, LH = 620;
const TRIM_MIN = -60, TRIM_MAX = 12, FINE_DB_PER_PX = 0.05;   // the face's kGainMin / kGainMax / kFineGainPerPx
const fmt1 = (v) => (Number.isFinite(v) ? (v < 0 ? '−' + (-v).toFixed(1) : v.toFixed(1)) : '−∞');
const fmtDr = (v) => (Number.isFinite(v) ? v.toFixed(1) : '--');
const fmtCorr = (v) => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(2);

function geometry() {
  const inr = { x: 14, y: 14, w: LW - 28, h: LH - 28 };
  const corr = { x: inr.x, y: inr.y + inr.h - 64, w: inr.w, h: 64 };
  const blockBottom = corr.y - 9;
  const faderW = clamp(inr.w * 0.20, 76, 90);   // the TRIM column (drawLevelsBay: jlimit (76, 90, width * 0.20)), then 10 px
  const fcol = { x: inr.x, y: inr.y + 3, w: faderW, h: (blockBottom - 10) - (inr.y + 3) };
  const scW = 30, g1 = 4, drW = 60, barW = 48;
  const clusterW = 4 * scW + 2 * barW + drW + 6 * g1;
  const rest = { x: inr.x + faderW + 10, w: inr.w - faderW - 10 };
  let x = rest.x + (rest.w - clusterW) / 2;
  const take = (w) => { const r = { x, w }; x += w + g1; return r; };
  const lScale = take(scW), lBar = take(barW), dlScale = take(scW), dCol = take(drW), drScale = take(scW), rBar = take(barW), rScale = take(scW);
  const top = inr.y, headerH = 80, footerH = 50, readoutH = 44;
  return { inr, corr, blockBottom, top, headerH, footerH, readoutH, fcol, lScale, lBar, dlScale, dCol, drScale, rBar, rScale };
}


// ---- the TRIM fader: the shared precision-fader primitive as the plugin draws it (layout / bay / slot / filament / tick
// hierarchy / numerals / cap / value lens), with the theme's baked Monolith head or the procedural Classic cap ----
function faderLayout(col) {
  const header = { y: col.y, h: 40 }, readout = { y: col.y + col.h - 40, h: 40 };
  const body = { x: col.x, y: col.y + 40 + 6, w: col.w, h: col.h - 80 - 12 };
  const trackCx = body.x + body.w * 0.70;
  const thumbW = clamp(col.w * 0.34, 27, 34);
  const band = { x: trackCx - thumbW * 0.5 - 4, y: body.y + 13, w: thumbW + 8, h: body.h - 26 };
  const rail = { x: trackCx - 2, y: band.y, w: 4, h: band.h };
  const tickGap = thumbW * 0.5 + 6;
  const scale = { x: body.x, y: band.y, w: (rail.x - tickGap - 8 - 3) - body.x, h: band.h };
  const rdW = Math.min(col.w, 62);
  const readoutRect = { x: col.x + (col.w - rdW) / 2, y: readout.y + (40 - 26) / 2 - 3, w: rdW, h: 26 };
  return { header, readout, body, trackCx, thumbW, band, rail, tickGap, scale, readoutRect };
}
const yForDb = (band, db) => band.y + band.h - clamp((db - TRIM_MIN) / (TRIM_MAX - TRIM_MIN), 0, 1) * band.h;
const capHalfH = (F, look) => 0.5 * (look.handle === 'classic' ? 48 : Math.round(F.thumbW * 2.34));

function mix(a, b, t) { return a.map((v, i) => v + (b[i] - v) * t); }
function drawFader(g, col, valDb, th, look, headImg, focused) {
  const F = faderLayout(col), ty = yForDb(F.band, valDb), acc = th.gem, lab = th.ice;
  const bayTone = (c) => { if (!(look.bay > 0)) return c; const gg = (c[0] + c[1] + c[2]) / 3 * 0.55; return mix(c, [gg, gg, gg], look.bay); };
  const e = look.elev;
  if (e > 0) {   // group elevation: a cast shadow on the floor (the bay reads raised)
    g.fillStyle = `rgba(0,0,0,${0.60 * e})`; roundRect(g, col.x + 2 + 3.5 * e, col.y + 3 + 7 * e, col.w, col.h, 10.5); g.fill();
  }
  g.fillStyle = css(bayTone([1, 2, 3])); roundRect(g, col.x, col.y, col.w, col.h, 8); g.fill();                 // dark cut
  g.strokeStyle = css(bayTone(lab), 0.12); g.lineWidth = 1; roundRect(g, col.x + 0.5, col.y + 0.5, col.w - 1, col.h - 1, 8); g.stroke();   // structural lip
  const face = { x: col.x + 2, y: col.y + 2, w: col.w - 5, h: col.h - 5 };
  const fg = g.createLinearGradient(0, face.y, 0, face.y + face.h);
  fg.addColorStop(0, css(bayTone([0x12, 0x18, 0x1f]))); fg.addColorStop(1, css(bayTone([0x0c, 0x10, 0x16])));
  g.fillStyle = fg; roundRect(g, face.x, face.y, face.w, face.h, 6); g.fill();
  g.fillStyle = css(bayTone([0x1f, 0x3b, 0x47]), 0.094); g.fillRect(face.x + 3, face.y, face.w - 6, 1); g.fillRect(face.x, face.y + 3, 1, face.h - 6);   // catchlight, top + left
  if (e > 0) { g.fillStyle = `rgba(255,255,255,${0.22 * e})`; g.fillRect(col.x + 4, col.y + 1, col.w - 8, 1); }
  g.fillStyle = 'rgba(0,0,0,0.32)'; g.fillRect(face.x + 3, face.y + face.h - 1, face.w - 6, 1); g.fillRect(face.x + face.w - 1, face.y + 3, 1, face.h - 6);
  if (focused) { g.strokeStyle = css(acc, 0.8); g.lineWidth = 1.5; roundRect(g, col.x - 2, col.y - 2, col.w + 4, col.h + 4, 9); g.stroke(); }   // keyboard focus

  // header: TRIM / dB
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '600 12.5px Geist, system-ui, sans-serif'; g.fillStyle = css(lab, 0.85); g.fillText('TRIM', col.x + col.w / 2, col.y + 10 + 7.5);
  g.font = '600 11px Geist, system-ui, sans-serif'; g.fillStyle = css(lab, 0.58); g.fillText('dB', col.x + col.w / 2, col.y + 25 + 7.5);

  // the recessed slot
  const sl = { x: F.rail.x - 1.5, y: F.rail.y - 2, w: F.rail.w + 3, h: F.rail.h + 4 };
  g.fillStyle = '#010204'; roundRect(g, sl.x, sl.y, sl.w, sl.h, 2.5); g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.72)'; roundRect(g, sl.x + 0.4, sl.y + 0.4, sl.w - 0.8, sl.h - 0.8, 2.5); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.09)'; g.fillRect(F.rail.x + F.rail.w - 1, F.rail.y, 1, F.rail.h);
  // the rail filament: unity datum -> thumb
  const y0 = yForDb(F.band, 0);
  if (Math.abs(y0 - ty) > 1) {
    const fil = g.createLinearGradient(0, y0, 0, ty); fil.addColorStop(0, css(acc, 0.14)); fil.addColorStop(1, css(brighter(acc, 0.25), 0.55));
    g.fillStyle = fil; g.fillRect(F.rail.x + F.rail.w / 2 - 0.6, Math.min(y0, ty), 1.2, Math.abs(ty - y0));
  }
  // the amber tick hierarchy (lit on the unity -> thumb path) + numerals
  const xr = F.rail.x - F.tickGap, loLit = Math.min(0, valDb), hiLit = Math.max(0, valDb);
  const litBoost = (db) => { if (db < loLit - 0.01 || db > hiLit + 0.01) return 0; const fr = Math.abs(db) / Math.max(1, Math.abs(valDb));
                             return 0.10 + 0.18 * clamp(fr, 0, 1) + 0.22 * Math.max(0, 1 - Math.abs(db - valDb) / 2.5); };
  const tick = (db, len, alpha, thick) => {
    const y = yForDb(F.band, db), datum = Math.abs(db) < 0.01, b = litBoost(db);
    const c = datum ? brighter(acc, 0.4) : (b > 0 ? brighter(acc, Math.min(0.55, 0.15 + b)) : acc);
    g.strokeStyle = css(c, Math.min(0.96, alpha + b)); g.lineWidth = thick; g.beginPath(); g.moveTo(xr - len, y); g.lineTo(xr, y); g.stroke();
  };
  for (let db = 11; db >= -59; --db) if (db % 3 !== 0) tick(db, 4, 0.12, 0.8);
  for (let db = 12; db >= -60; db -= 3) if (db % 6 !== 0) tick(db, 7, 0.24, 1.0);
  g.textAlign = 'right';
  for (let db = 12; db >= -60; db -= 6) {
    const y = yForDb(F.band, db), len = db === 0 ? 13 : 11;
    g.strokeStyle = 'rgba(0,0,0,0.30)'; g.lineWidth = 1; g.beginPath(); g.moveTo(xr - len, y + 1); g.lineTo(xr, y + 1); g.stroke();
    tick(db, len, db === 0 ? 1.0 : 0.55, db === 0 ? 2.4 : 1.2);
    g.font = '600 11px Geist, system-ui, sans-serif'; g.fillStyle = css(lab, db === 0 ? 1.0 : 0.62);
    g.fillText(db < 0 ? '−' + (-db) : String(db), F.scale.x + F.scale.w - 3, y);
  }
  g.font = '600 9px Geist, system-ui, sans-serif'; g.fillStyle = css(lab, 0.42);
  for (const db of [9, 3, -3, -9, -15, -21, -27, -33]) g.fillText(db < 0 ? '−' + (-db) : String(db), F.scale.x + F.scale.w - 3, yForDb(F.band, db));

  // the cap
  if (look.handle === 'monolith' && headImg && headImg.complete && headImg.naturalWidth) {
    const capW = Math.round(F.thumbW * 1.14), capH = Math.round(F.thumbW * 2.34);
    g.imageSmoothingQuality = 'high';
    g.drawImage(headImg, F.trackCx - capW / 2, ty - capH / 2, capW, capH);   // the baked head (datum colour baked in)
  } else drawClassicCap(g, F, ty, acc);

  // the TRIM value as a secondary gem lens (the same glass as the L / R PEAK windows)
  const r = F.readoutRect, s = GEMS[look.gem].map(rgbOf);
  const gr = g.createLinearGradient(0, r.y, 0, r.y + r.h); gr.addColorStop(0, css(s[0])); gr.addColorStop(0.5, css(s[1])); gr.addColorStop(1, css(s[2]));
  g.fillStyle = '#000'; roundRect(g, r.x - 1, r.y - 1, r.w + 2, r.h + 2, 5); g.fill();
  g.fillStyle = gr; roundRect(g, r.x, r.y, r.w, r.h, 4); g.fill();
  g.strokeStyle = css(s[3], 0.55); g.lineWidth = 1; roundRect(g, r.x + 1.5, r.y + 1.5, r.w - 3, r.h - 3, 3); g.stroke();
  g.font = '500 15px "Geist Mono", ui-monospace, monospace'; g.fillStyle = css(s[5]); g.textAlign = 'center';
  g.fillText((valDb > 0 ? '+' : valDb < 0 ? '−' : '') + Math.abs(valDb).toFixed(1), r.x + r.w / 2, r.y + r.h / 2 + 0.5);
  return F;
}

// The Classic concave finger-grip cap (precisionfader::drawClassicCap), toned Dark Nickel (brightness 0.6).
function drawClassicCap(g, F, ty, acc) {
  const tone = (c) => c.map((v) => v * 0.6);
  const capH = 48, capW = F.thumbW, cap = { x: F.trackCx - capW / 2, y: ty - capH / 2, w: capW, h: capH };
  g.fillStyle = 'rgba(0,0,0,0.42)'; roundRect(g, cap.x - 2.5, cap.y + 1, cap.w + 5, cap.h + 5, 4); g.fill();
  g.fillStyle = 'rgba(0,0,0,0.82)'; roundRect(g, cap.x - 1, cap.y, cap.w + 2, cap.h + 3, 3); g.fill();
  const sh = g.createLinearGradient(0, cap.y, 0, cap.y + cap.h);
  sh.addColorStop(0, css(tone([38, 41, 43]))); sh.addColorStop(0.5, css(tone([20, 22, 24]))); sh.addColorStop(1, css(tone([11, 13, 15])));
  g.fillStyle = sh; roundRect(g, cap.x, cap.y, cap.w, cap.h, 2.5); g.fill();
  g.strokeStyle = 'rgba(6,8,9,0.95)'; g.lineWidth = 1; roundRect(g, cap.x + 0.5, cap.y + 0.5, cap.w - 1, cap.h - 1, 2.5); g.stroke();
  const f = { x: cap.x + 2, y: cap.y + 2.5, w: cap.w - 4, h: cap.h - 5 };
  const mg = g.createLinearGradient(0, f.y, 0, f.y + f.h);
  [[0, [196, 197, 187]], [0.10, [150, 152, 143]], [0.26, [92, 94, 88]], [0.50, [64, 66, 61]], [0.74, [92, 94, 88]], [0.90, [150, 152, 143]], [1, [188, 190, 180]]]
    .forEach(([o, c]) => mg.addColorStop(o, css(tone(c))));
  g.fillStyle = mg; roundRect(g, f.x, f.y, f.w, f.h, 2); g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.6)'; roundRect(g, f.x + 0.5, f.y + 0.5, f.w - 1, f.h - 1, 2); g.stroke();
  g.fillStyle = css(tone([238, 238, 222]), 0.4); g.fillRect(f.x + 1.5, f.y + 0.7, f.w - 3, 1);
  g.fillStyle = css(tone([222, 224, 210]), 0.32); g.fillRect(f.x + 1.5, f.y + f.h - 1.7, f.w - 3, 1);
  const gl = f.x + 2, gw = f.w - 4, yd = f.y + f.h / 2;
  for (let gy = f.y + 4; gy <= f.y + f.h - 3; gy += 3.8) {   // knurling
    if (Math.abs(gy - yd) < 3.5) continue;
    g.fillStyle = 'rgba(0,0,0,0.42)'; g.fillRect(gl, gy + 0.2, gw, 1);
    g.fillStyle = 'rgba(255,255,255,0.14)'; g.fillRect(gl, gy - 0.4, gw, 0.8);
  }
  g.fillStyle = 'rgba(0,0,0,0.58)'; g.fillRect(gl, yd - 2.6, gw, 5.2);   // the inlaid datum channel
  g.fillStyle = css(acc, 0.95); g.fillRect(gl, yd - 1.1, gw, 2.2);
  g.fillStyle = css(brighter(acc, 0.5), 0.4); g.fillRect(gl + 1, yd - 1.65, gw - 2, 0.7);
  g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(gl + 1, yd + 1.05, gw - 2, 0.9);
}

function drawFace(g, R, th, look, trim) {
  const G = geometry();
  const stops = PALETTES[look.palette];
  const lab = th.ice, vt = th.ink;
  g.clearRect(0, 0, LW, LH);
  // the black enclosure
  const enc = g.createLinearGradient(0, 0, 0, LH);
  enc.addColorStop(0, '#07090c'); enc.addColorStop(1, '#030405');
  g.fillStyle = enc; roundRect(g, 0.5, 0.5, LW - 1, LH - 1, 8); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.05)'; g.lineWidth = 1; roundRect(g, 1.5, 1.5, LW - 3, LH - 3, 7); g.stroke();

  drawFader(g, G.fcol, trim.db, th, look, trim.img, trim.focused);

  const segsFor = (h) => (look.fine ? Math.max(32, Math.floor(h / 6)) : Math.max(24, Math.floor(h / 9)));
  const mtrY = (col, db) => col.y + col.h - dbToNorm(db) * col.h;

  function peakGlass(r, label, value, over) {
    const s = GEMS[look.gem].map(rgbOf);
    const gr = g.createLinearGradient(0, r.y, 0, r.y + r.h);
    gr.addColorStop(0, css(s[0])); gr.addColorStop(0.5, css(s[1])); gr.addColorStop(1, css(s[2]));
    g.fillStyle = '#000'; roundRect(g, r.x - 1.5, r.y - 1.5, r.w + 3, r.h + 3, 5); g.fill();
    g.fillStyle = gr; roundRect(g, r.x, r.y, r.w, r.h, 4); g.fill();
    g.strokeStyle = css(s[3], 0.55); g.lineWidth = 1; roundRect(g, r.x + 1.5, r.y + 1.5, r.w - 3, r.h - 3, 3); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(r.x + 4, r.y + 2, r.w - 8, 1);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = css(s[4]); g.font = '600 10.5px Geist, system-ui, sans-serif'; g.fillText(label, r.x + r.w / 2, r.y + 12);
    g.font = '500 25px "Geist Mono", ui-monospace, monospace';
    const tw = g.measureText(value).width, fit = Math.min(25, 25 * (r.w - 8) / Math.max(1, tw));   // a 5-character value (e.g. -10.4) still fits the glass
    g.fillStyle = css(over ? s[6] : s[5]); g.font = `500 ${fit.toFixed(1)}px "Geist Mono", ui-monospace, monospace`;
    if (over) { g.shadowColor = css(s[6], 0.6); g.shadowBlur = 6; }
    g.fillText(value, r.x + r.w / 2, r.y + 34);
    g.shadowBlur = 0;
  }

  function ladder(col, db, pk, tp, left, clipOn) {
    // clip window (the top instrument zone)
    const cz = { x: col.x + 3, y: col.y, w: col.w - 6, h: 11 };
    g.fillStyle = '#120d0f'; g.fillRect(cz.x, cz.y, cz.w, cz.h);
    g.strokeStyle = '#241c20'; g.lineWidth = 1; g.strokeRect(cz.x + 0.5, cz.y + 0.5, cz.w - 1, cz.h - 1);
    const lamp = rgbOf(look.lamp[0]), core = rgbOf(look.lamp[1]);
    if (clipOn) {   // emitter body under smoked glass, then the hot core
      g.shadowColor = css(lamp, 0.8); g.shadowBlur = 8;
      g.fillStyle = css(lamp, 0.95); g.fillRect(cz.x + 3, cz.y + 3, cz.w - 6, cz.h - 6); g.shadowBlur = 0;
      g.fillStyle = css(core, 0.9); g.fillRect(cz.x + 6, cz.y + 4.5, cz.w - 12, cz.h - 9);
    } else { g.fillStyle = 'rgba(80,16,18,0.35)'; g.fillRect(cz.x + 3, cz.y + 4, cz.w - 6, cz.h - 8); }
    const L = { x: col.x, y: col.y + 13, w: col.w, h: col.h - 13 };
    // well + trough
    g.fillStyle = '#05070a'; g.fillRect(L.x, L.y, L.w, L.h);
    const segs = segsFor(L.h), sh = L.h / segs;
    const lit = Number.isFinite(db) ? dbToNorm(db) : -1;
    const posf = lit * (segs - 1), lead = Math.floor(posf) + 1, pfr = clamp(posf - Math.floor(posf), 0, 1);
    for (let s = 0; s < segs; ++s) {
      const frac = s / (segs - 1), base = vividSeg(normToDb(frac), stops);
      const y = L.y + L.h - s * sh - sh * 0.5, h = sh * 0.5, x = L.x + 3.5, w = L.w - 7;
      const on = frac <= lit;
      if (!on && s === lead && pfr > 0.004 && lit >= 0) {   // the smooth leading cell (EdgeFill::Smooth)
        const fh = h * pfr; g.fillStyle = css(base, 0.96); g.fillRect(x, y + h - fh, w, fh);
        g.fillStyle = css(brighter(base, 0.28), 0.55); g.fillRect(x, y + h - fh + fh * 0.25, w, fh * 0.5);
        continue;
      }
      g.fillStyle = css(base, on ? 0.96 : 0.05); g.fillRect(x, y, w, h);
      g.fillStyle = `rgba(255,255,255,${on ? 0.06 : 0.03})`; g.fillRect(x, y, w, 0.75);
      if (on) { g.fillStyle = css(brighter(base, 0.28), 0.55); g.fillRect(x, y + h * 0.25, w, h * 0.5); }
    }
    g.fillStyle = 'rgba(58,71,80,0.045)'; g.fillRect(L.x, L.y, L.w, L.h);   // smoked-glass cover
    // true-peak hairline
    if (Number.isFinite(tp) && tp > SP.lo + 0.5) {
      const y = mtrY(L, clamp(tp, SP.lo, SP.hi)), hot = tp > -1;
      g.strokeStyle = hot ? 'rgba(240,106,95,0.7)' : css(lab, 0.5); g.lineWidth = 1;
      g.beginPath(); g.moveTo(L.x + 3.5, y); g.lineTo(L.x + L.w - 3.5, y); g.stroke();
    }
    // peak-hold marker
    if (Number.isFinite(pk) && pk > SP.lo + 0.5) {
      const y = mtrY(L, pk); g.fillStyle = g.strokeStyle = css(brighter(vividSeg(pk, stops), 0.2));
      if (look.marker === 'line') { g.lineWidth = 1.4; g.beginPath(); g.moveTo(L.x + 3.5, y); g.lineTo(L.x + L.w - 3.5, y); g.stroke(); }
      else if (look.marker === 'diamond') { const r = 3, cx = left ? L.x - 1 - r : L.x + L.w + 1 + r; g.beginPath(); g.moveTo(cx, y - r); g.lineTo(cx + r, y); g.lineTo(cx, y + r); g.lineTo(cx - r, y); g.closePath(); g.fill(); }
      else { const ax = left ? L.x - 1 : L.x + L.w + 1, d = left ? -4 : 4; g.beginPath(); g.moveTo(ax, y); g.lineTo(ax + d, y - 3); g.lineTo(ax + d, y + 3); g.closePath(); g.fill(); }
    }
    g.strokeStyle = 'rgba(0,0,0,0.6)'; g.lineWidth = 1; g.strokeRect(L.x + 0.5, L.y + 0.5, L.w - 1, L.h - 1);
    g.fillStyle = 'rgba(255,255,255,0.09)'; g.fillRect(L.x + 2, L.y + 1, L.w - 4, 1);
    return L;
  }

  function readout(cx, y, label, value, color) {
    g.textBaseline = 'middle';
    g.font = '600 12px Geist, system-ui, sans-serif'; g.fillStyle = css(lab, 0.5); g.textAlign = 'right'; g.fillText(label, cx - 6, y);
    g.font = '500 13.5px "Geist Mono", ui-monospace, monospace'; g.fillStyle = color; g.textAlign = 'right'; g.fillText(value, cx + 46, y);
  }

  function channel(scaleR, barR, left, nm, lvl, pk, maxPk, rmsDb, tp, clipOn) {
    const blockX = Math.min(scaleR.x, barR.x), blockW = scaleR.w + barR.w + 4;
    const over = Number.isFinite(maxPk) && maxPk > -1;
    const rubyW = barR.w + 22;
    peakGlass({ x: barR.x + barR.w / 2 - rubyW / 2, y: G.top + 3, w: rubyW, h: 52 }, nm + ' PEAK', fmt1(maxPk), over);
    g.font = '600 12px Geist, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = clipOn ? '#c9564e' : '#412826'; g.fillText('CLIP', barR.x + barR.w / 2, G.top + G.headerH - 10);
    const mid = { x: barR.x, y: G.top + G.headerH, w: barR.w, h: G.blockBottom - (G.footerH + 4) - (G.top + G.headerH) };
    const L = ladder(mid, lvl, pk, tp, left, clipOn);
    // scale numerals (0 emphasised) + calibrated ticks
    g.font = '500 12px "Geist Mono", ui-monospace, monospace'; g.textBaseline = 'middle';
    for (const db of SP.ticks) {
      g.fillStyle = css(lab, db === 0 ? 0.79 : 0.46); g.textAlign = left ? 'right' : 'left';
      g.fillText(db < 0 ? '−' + (-db) : String(db), left ? scaleR.x + scaleR.w - 2 : scaleR.x + 2, mtrY(L, db));
    }
    const edge = left ? L.x : L.x + L.w, dir = left ? -1 : 1;
    const tick = (db, len, a) => { if (SP.ticks.includes(db)) return; const y = mtrY(L, db); g.strokeStyle = css(lab, a); g.lineWidth = 1; g.beginPath(); g.moveTo(edge, y); g.lineTo(edge + dir * len, y); g.stroke(); };
    for (let db = 6; db >= -60; --db) if (db % 3 !== 0 && db >= -24) tick(db, 3, 0.14);
    for (let db = 6; db >= -60; db -= 3) if (db % 6 !== 0) tick(db, 5, 0.28);
    for (let db = 6; db >= -60; db -= 6) tick(db, 8, 0.5);
    // RMS / TP readouts
    const cx = blockX + blockW / 2 - 10, fy = G.blockBottom - G.readoutH;
    readout(cx, fy + 10.5, 'RMS', fmt1(rmsDb), css(vt, 0.95));
    readout(cx, fy + 32, 'TP', fmt1(tp), Number.isFinite(tp) && tp > -1 ? '#f06a5f' : '#d8574d');
  }

  channel(G.lScale, G.lBar, true, 'L', R.dispL, R.dispHeldL, R.o[OUT.maxL], R.o[OUT.rmsL], R.o[OUT.tpL], R.o[OUT.clipL] > 0.5);
  channel(G.rScale, G.rBar, false, 'R', R.dispR, R.dispHeldR, R.o[OUT.maxR], R.o[OUT.rmsR], R.o[OUT.tpR], R.o[OUT.clipR] > 0.5);

  // DR: header, twin rails, flanking 0..24 scales, PLR / PSR
  const acc = th.gem;
  const headCx = G.dCol.x + G.dCol.w / 2;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '600 12px Geist, system-ui, sans-serif'; g.fillStyle = css(lab, 0.76); g.fillText('DYNAMIC RANGE', headCx, G.top + 11);
  g.font = '500 27px "Geist Mono", ui-monospace, monospace'; g.fillStyle = css(acc.map((v) => v * 0.8), 1); g.fillText(fmtDr(R.o[OUT.dr]), headCx, G.top + 37);
  const dMidTop = G.top + G.headerH + 13, dMid = { x: G.dCol.x, y: dMidTop, w: G.dCol.w, h: G.blockBottom - (G.footerH + 4) - dMidTop };
  g.fillStyle = '#05070a'; roundRect(g, dMid.x, dMid.y, dMid.w, dMid.h, 3); g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.6)'; g.lineWidth = 1; roundRect(g, dMid.x + 0.5, dMid.y + 0.5, dMid.w - 1, dMid.h - 1, 3); g.stroke();
  const bars = { x: dMid.x + 4, y: dMid.y + 3, w: dMid.w - 8, h: dMid.h - 6 };
  const drY = (v) => bars.y + bars.h - clamp(v / 24, 0, 1) * bars.h;
  const bw = Math.min(20, (bars.w - 10) / 2), side = (bars.w - 10 - 2 * bw) / 2;
  const segs = segsFor(bars.h), sh = bars.h / segs;
  const column = (bx, v, cap) => {
    const lit = clamp((Number.isFinite(v) ? v : 0) / 24, 0, 1);
    g.fillStyle = '#030406'; g.fillRect(bx, bars.y, bw, bars.h);
    for (let s = 0; s < segs; ++s) {
      const frac = s / (segs - 1), on = frac <= lit && Number.isFinite(v);
      const y = bars.y + bars.h - s * sh - sh * 0.6;
      g.fillStyle = css(acc.map((c) => c * (on ? 0.87 : 1)), on ? 0.95 : 0.05); g.fillRect(bx + 2.5, y, bw - 5, sh * 0.6);
      if (on) { g.fillStyle = css(brighter(acc, 0.28).map((c) => c * 0.87), 0.55); g.fillRect(bx + 2.5, y + sh * 0.15, bw - 5, sh * 0.3); }
    }
    g.font = '600 9px Geist, system-ui, sans-serif'; g.fillStyle = css(lab, 0.55); g.textAlign = 'center'; g.fillText(cap, bx + bw / 2, bars.y - 11);
  };
  column(bars.x + side, R.o[OUT.drL], 'L');
  column(bars.x + bars.w - side - bw, R.o[OUT.drR], 'R');
  g.font = '500 12px "Geist Mono", ui-monospace, monospace'; g.textBaseline = 'middle';
  for (let d = 0; d <= 24; d += 6) {
    g.fillStyle = css(lab, d === 0 ? 0.79 : 0.46);
    g.textAlign = 'right'; g.fillText(String(d), G.dlScale.x + G.dlScale.w - 2, drY(d));
    g.textAlign = 'left'; g.fillText(String(d), G.drScale.x + 2, drY(d));
  }
  const fy = G.blockBottom - G.readoutH;
  readout(headCx - 12, fy + 10.5, 'PLR', fmtDr(R.o[OUT.plr]), css(vt, 0.95));
  readout(headCx - 12, fy + 32, 'PSR', fmtDr(R.o[OUT.psr]), css(vt, 0.95));

  // correlation footer: separator, -1 / +1 scale, the trough with its carriage, the signed value lens
  const x0 = G.lScale.x, x1 = G.rScale.x + G.rScale.w;
  g.fillStyle = css(lab, 0.12); g.fillRect(x0, G.corr.y, x1 - x0, 1);
  const c = clamp(R.o[OUT.corr], -1, 1);
  const pos = [0x58, 0xc6, 0x6a], neu = [0xc9, 0xc2, 0x4a], neg = [0xe2, 0x3b, 0x32];
  const cc = c >= 0.3 ? pos : c >= 0 ? neu : neg;
  const ty = G.corr.y + 9;
  g.font = '500 9px "Geist Mono", ui-monospace, monospace'; g.fillStyle = css(lab, 0.46); g.textBaseline = 'middle';
  g.textAlign = 'left'; g.fillText('−1', x0, ty + 5); g.textAlign = 'right'; g.fillText('+1', x1, ty + 5);
  const tr = { x: x0, y: ty + 16, w: x1 - x0, h: 10 };
  g.fillStyle = '#020304'; roundRect(g, tr.x, tr.y, tr.w, tr.h, 2); g.fill();
  const tg = g.createLinearGradient(tr.x, 0, tr.x + tr.w, 0);
  tg.addColorStop(0, css(neg, 0.22)); tg.addColorStop(0.5, css(neu, 0.12)); tg.addColorStop(1, css(pos, 0.22));
  g.fillStyle = tg; g.fillRect(tr.x + 2, tr.y + 3, tr.w - 4, tr.h - 6);
  const mx = tr.x + tr.w / 2; g.fillStyle = css(lab, 0.45); g.fillRect(mx - 0.5, tr.y - 1, 1, tr.h + 2);
  const px = tr.x + 3 + (c + 1) / 2 * (tr.w - 6);
  g.fillStyle = css(cc); g.shadowColor = css(cc, 0.7); g.shadowBlur = 5; g.fillRect(px - 2.5, tr.y + 1.5, 5, tr.h - 3); g.shadowBlur = 0;
  const lens = { w: 50, h: 18 }; lens.x = x1 - lens.w; lens.y = tr.y + tr.h + 6;
  g.fillStyle = '#020304'; roundRect(g, lens.x, lens.y, lens.w, lens.h, 3); g.fill();
  g.strokeStyle = css(cc, 0.35); roundRect(g, lens.x + 0.5, lens.y + 0.5, lens.w - 1, lens.h - 1, 3); g.stroke();
  g.font = '500 12px "Geist Mono", ui-monospace, monospace'; g.fillStyle = css(cc); g.textAlign = 'center';
  g.fillText(fmtCorr(c), lens.x + lens.w / 2, lens.y + lens.h / 2 + 0.5);
}

function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

// ---- the controller ----
export function mount(root, opts) {
  const base = opts.base;                         // e.g. '/vekt-live/'
  const canvas = root.querySelector('canvas');
  const g = canvas.getContext('2d');
  const audio = root.querySelector('audio');
  const $ = (s) => root.querySelector(s);
  const btnDemo = $('[data-vl-demo]'), btnPause = $('[data-vl-pause]'), btnReset = $('[data-vl-reset]');
  const fileIn = $('[data-vl-file]'), drop = $('[data-vl-drop]'), status = $('[data-vl-status]'), sr = $('[data-vl-sr]');
  const trimHit = $('[data-vl-trim]'), trimIn = $('[data-vl-trim-input]');
  const reduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

  const R = { o: new Float32Array(32).fill(-Infinity), dispL: -Infinity, dispR: -Infinity, dispHeldL: -Infinity, dispHeldR: -Infinity };
  R.o[OUT.corr] = 1; R.o[OUT.corrMin] = 1; R.o[OUT.clipL] = 0; R.o[OUT.clipR] = 0;
  let th = null, look = LOOKS['deep-ocean'];
  function readTheme() {
    const cs = getComputedStyle(document.documentElement);
    // registered (@property <color>) tokens compute to rgb(...); unregistered ones stay as written (#hex)
    const tok = (n, d) => {
      const v = cs.getPropertyValue(n).trim();
      if (v[0] === '#' && (v.length === 7 || v.length === 4)) return hex(v.length === 4 ? '#' + v[1] + v[1] + v[2] + v[2] + v[3] + v[3] : v);
      const m = v.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/);
      return m ? [+m[1], +m[2], +m[3]] : hex(d);
    };
    th = { ice: tok('--ice', '#cdf2ff'), ink: tok('--ink', '#e6f7fc'), gem: tok('--gem', '#55d4f5') };
    look = LOOKS[document.documentElement.getAttribute('data-vekt-theme')] || LOOKS['deep-ocean'];
  }
  // TRIM: the face's own value while you drag (displayed), sent to the engine as the plugin's parameter
  const trim = { db: 0, img: null, focused: false };
  const heads = {};
  function headFor(slug) {   // the theme's baked fader head, loaded once per finish
    if (!heads[slug]) { const im = new Image(); im.decoding = 'async'; im.onload = () => requestDraw(); im.src = base + 'fader-' + slug + '.webp?v=' + VERSION; heads[slug] = im; }
    return heads[slug];
  }
  function syncHead() { const slug = document.documentElement.getAttribute('data-vekt-theme') || 'deep-ocean'; trim.img = (LOOKS[slug] || LOOKS['deep-ocean']).handle === 'monolith' ? headFor(LOOKS[slug] ? slug : 'deep-ocean') : null; }
  readTheme();
  syncHead();
  // the site's colour tokens TRANSITION on a theme change (registered @property), so a read at the moment of the change
  // returns the old colour: re-read for the next second, and every 250 ms while drawing (cheap: one computed style)
  let themeUntil = 0, themeAt = 0;
  new MutationObserver(() => { readTheme(); syncHead(); themeUntil = performance.now() + 1200; requestDraw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-vekt-theme'] });

  // canvas sizing: the face is drawn in LW x LH logical px, scaled to the element's CSS width at device resolution
  let scale = 1;
  function resize() {
    const w = canvas.clientWidth || LW, dpr = Math.min(3, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(w * LH / LW * dpr);
    scale = canvas.width / LW; requestDraw();
    const fc = geometry().fcol, pc = (v, of) => (100 * v / of).toFixed(3) + '%';
    Object.assign(trimHit.style, { left: pc(fc.x, LW), top: pc(fc.y, LH), width: pc(fc.w, LW), height: pc(fc.h, LH) });
  }
  new ResizeObserver(resize).observe(canvas);

  let drawQueued = false, lastT = 0, playing = false, onScreen = true;
  function requestDraw() { if (!drawQueued) { drawQueued = true; requestAnimationFrame(frame); } }
  let display = null;   // a main-thread instance of vekt.wasm, for the face's own display easing (vw_display_step)
  function frame(t) {
    drawQueued = false;
    const dt = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t;
    const tgt = [R.o[OUT.ladL], R.o[OUT.ladR], R.o[OUT.heldL], R.o[OUT.heldR]];
    let settled = true;
    if (display && !reduced()) {
      const step = (d, target, kind) => display.vw_display_step(d, target, kind, BALLISTICS, dt);
      R.dispL = step(R.dispL, tgt[0], 0); R.dispR = step(R.dispR, tgt[1], 0);
      R.dispHeldL = step(R.dispHeldL, tgt[2], 1); R.dispHeldR = step(R.dispHeldR, tgt[3], 1);
      settled = R.dispL === tgt[0] && R.dispR === tgt[1] && R.dispHeldL === tgt[2] && R.dispHeldR === tgt[3];
    } else { R.dispL = tgt[0]; R.dispR = tgt[1]; R.dispHeldL = tgt[2]; R.dispHeldR = tgt[3]; }
    if (t - themeAt > 250) { themeAt = t; readTheme(); }
    g.setTransform(scale, 0, 0, scale, 0, 0);
    drawFace(g, R, th, look, trim);
    if (onScreen && (t < themeUntil || (!reduced() && (playing || !settled)))) requestDraw(); else lastT = 0;
  }
  new IntersectionObserver((es) => { onScreen = es[es.length - 1].isIntersecting; if (onScreen) requestDraw(); }).observe(canvas);


  // ---- TRIM interaction: the plugin face's gestures. Grab the cap = relative (no jump); press the travel off the cap =
  // jump there; Shift-drag, or drag the value lens = fine (0.05 dB per px); double-click = 0 dB. Keyboard: the range input.
  function setTrim(db, fromInput) {
    trim.db = clamp(db, TRIM_MIN, TRIM_MAX);
    if (!fromInput) trimIn.value = trim.db.toFixed(2);
    trimIn.setAttribute('aria-valuetext', (trim.db > 0 ? '+' : '') + trim.db.toFixed(1) + ' dB');
    if (node) node.port.postMessage({ type: 'set', key: 'trimDb', value: trim.db });
    requestDraw();
  }
  const toLogical = (e) => { const r = trimHit.getBoundingClientRect(), fc = geometry().fcol; return fc.y + (e.clientY - r.top) * fc.h / Math.max(1, r.height); };
  let drag = null;
  trimHit.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const F = faderLayout(geometry().fcol), y = toLogical(e);
    const inBand = y >= F.band.y && y <= F.band.y + F.band.h, inLens = y >= F.readoutRect.y - 4;
    if (!inBand && !inLens) return;
    e.preventDefault(); try { trimHit.setPointerCapture(e.pointerId); } catch (err) { /* no active pointer */ } trimIn.focus({ preventScroll: true });
    if (e.shiftKey || (!inBand && inLens)) drag = { fine: true, y0: y, db0: trim.db };
    else {
      const capY = yForDb(F.band, trim.db);
      if (Math.abs(y - capY) <= capHalfH(F, look)) drag = { fine: false, off: y - capY };
      else { drag = { fine: false, off: 0 }; setFromY(y); }
    }
  });
  function setFromY(y) { const F = faderLayout(geometry().fcol); const t = clamp((F.band.y + F.band.h - y) / Math.max(1, F.band.h), 0, 1); setTrim(TRIM_MIN + t * (TRIM_MAX - TRIM_MIN)); }
  trimHit.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const y = toLogical(e);
    if (drag.fine) setTrim(drag.db0 + (drag.y0 - y) * FINE_DB_PER_PX); else setFromY(y - drag.off);
  });
  const endDrag = () => { drag = null; };
  trimHit.addEventListener('pointerup', endDrag); trimHit.addEventListener('pointercancel', endDrag);
  trimHit.addEventListener('dblclick', () => setTrim(0));
  trimIn.addEventListener('input', () => setTrim(parseFloat(trimIn.value), true));
  trimIn.addEventListener('focus', () => { trim.focused = trimIn.matches(':focus-visible'); requestDraw(); });
  trimIn.addEventListener('blur', () => { trim.focused = false; requestDraw(); });

  // text alternative, refreshed once a second (not a live region: it would talk over the music)
  let lastSr = 0;
  function updateSr(now) {
    if (now - lastSr < 1000) return; lastSr = now;
    const o = R.o, p = (v) => fmt1(v).replace('−', '-');
    sr.textContent = `L peak ${p(o[OUT.maxL])} dBFS, R peak ${p(o[OUT.maxR])} dBFS. True peak L ${p(o[OUT.tpL])}, R ${p(o[OUT.tpR])} dBTP. ` +
      `RMS L ${p(o[OUT.rmsL])}, R ${p(o[OUT.rmsR])} dBFS. DR ${fmtDr(o[OUT.dr])}. PLR ${fmtDr(o[OUT.plr])}, PSR ${fmtDr(o[OUT.psr])}. ` +
      `Correlation ${fmtCorr(o[OUT.corr])}. TRIM ${(trim.db > 0 ? '+' : '') + trim.db.toFixed(1)} dB.${o[OUT.clipL] > 0.5 || o[OUT.clipR] > 0.5 ? ' Clip.' : ''}`;
  }

  // Audio graph. Safari / iOS only start audio inside the user's gesture, and an await ends the gesture. So the first
  // press does everything that needs the gesture SYNCHRONOUSLY: create + resume the AudioContext, route the <audio>
  // element into it (createMediaElementSource), and call audio.play(). The element plays into an unconnected source
  // (silent) while the worklet and vekt.wasm load; once the meter is connected, playback restarts from the top, so the
  // whole track is heard and metered. Later presses find the graph built and just play.
  let ctx = null, src = null, node = null, building = null, objUrl = null;
  function unlockSync() {   // call FIRST in every gesture handler, before any await
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'playback' });
      src = ctx.createMediaElementSource(audio);
    }
    if (ctx.state !== 'running') { const r = ctx.resume(); if (r && r.catch) r.catch(() => {}); }
  }
  function ensureMeter() {   // after unlockSync: load the worklet + engine and connect them (once)
    if (node) return Promise.resolve(false);
    if (building) return building;
    building = (async () => {
      setStatus('Loading the meter…');
      const [bytes] = await Promise.all([fetch(base + 'vekt.wasm?v=' + VERSION).then((r) => r.arrayBuffer()), ctx.audioWorklet.addModule(base + 'vekt-processor.js?v=' + VERSION)]);
      const module = await WebAssembly.compile(bytes);
      display = (await WebAssembly.instantiate(module, {})).exports; if (display._initialize) display._initialize();
      if (display.vw_out_count() !== OUT_COUNT) throw new Error('meter version mismatch');   // never draw readings under the wrong labels
      const nodeOpts = (po) => ({ numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2], channelCount: 2, channelCountMode: 'explicit', channelInterpretation: 'speakers', processorOptions: po });
      let n;
      try { n = new AudioWorkletNode(ctx, 'vekt-meter', nodeOpts({ module })); }
      catch (e) { n = new AudioWorkletNode(ctx, 'vekt-meter', nodeOpts({ bytes })); }   // a browser that cannot clone a Module into the worklet
      n.port.onmessage = (e) => {
        const f = new Float32Array(e.data);
        if (f.length !== OUT_COUNT + 1) return;   // not the reading block this face draws
        R.o.set(f.subarray(0, Math.min(f.length - 1, R.o.length)));
        n.port.postMessage({ type: 'ret', buf: e.data }, [e.data]);   // hand the buffer back for reuse
        updateSr(performance.now());
        requestDraw();
      };
      n.port.postMessage({ type: 'set', key: 'trimDb', value: trim.db });   // a TRIM set before the first Play applies
      n.port.postMessage({ type: 'active', value: !audio.paused });
      src.connect(n).connect(ctx.destination);
      node = n;
      return true;   // freshly connected
    })();
    return building.finally(() => { building = null; });
  }
  function setStatus(s) { status.textContent = s; }
  const setActive = (on) => { playing = on; if (node) node.port.postMessage({ type: 'active', value: on }); root.classList.toggle('vl-playing', on); btnPause.disabled = !audio.src; btnPause.textContent = on ? 'Pause' : 'Play'; if (on) requestDraw(); };
  audio.addEventListener('play', () => setActive(true));
  audio.addEventListener('pause', () => setActive(false));
  audio.addEventListener('ended', () => { setActive(false); setStatus(status.dataset.name ? status.dataset.name + ': finished. Readings hold until Reset.' : 'Finished.'); });
  audio.addEventListener('error', () => { setActive(false); setStatus('This browser cannot play that file. Try a WAV, MP3, AAC or FLAC file.'); });
  const fail = (e) => { setActive(false); setStatus('Could not start audio here (' + (e && e.name ? e.name : 'error') + ').'); };

  function playSrc(url, name) {   // called synchronously from the gesture
    try { unlockSync(); } catch (e) { fail(e); return; }
    if (node) node.port.postMessage({ type: 'reset' });
    R.dispL = R.dispR = R.dispHeldL = R.dispHeldR = -Infinity;
    audio.src = url; status.dataset.name = name;
    const p = audio.play();   // inside the gesture: no await before this line
    if (p && p.catch) p.catch((e) => { if (!e || e.name !== 'AbortError') fail(e); });
    ensureMeter().then((fresh) => {
      if (fresh) { node.port.postMessage({ type: 'reset' }); audio.currentTime = 0; }   // meter (and hear) the track from its start
      setStatus('Metering: ' + name);
    }).catch(fail);
  }
  btnDemo.addEventListener('click', () => playSrc(base + 'demo.m4a?v=' + VERSION, opts.demoName || 'Demo track'));
  btnPause.addEventListener('click', () => {
    if (!audio.src) return;
    if (!audio.paused) { audio.pause(); return; }
    try { unlockSync(); } catch (e) { fail(e); return; }
    const p = audio.play(); if (p && p.catch) p.catch((e) => { if (!e || e.name !== 'AbortError') fail(e); });
    ensureMeter().catch(fail);
  });
  btnReset.addEventListener('click', () => { if (node) node.port.postMessage({ type: 'reset' }); R.dispL = R.dispR = R.dispHeldL = R.dispHeldR = -Infinity; requestDraw(); });
  function takeFile(file) {
    if (!file) return;
    if (objUrl) URL.revokeObjectURL(objUrl);
    objUrl = URL.createObjectURL(file);   // a local URL: the file is read by this browser only, never uploaded
    playSrc(objUrl, file.name);
  }
  fileIn.addEventListener('change', () => { takeFile(fileIn.files && fileIn.files[0]); fileIn.value = ''; });
  ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('vl-over'); }));
  ['dragleave', 'dragend'].forEach((t) => drop.addEventListener(t, () => drop.classList.remove('vl-over')));
  drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('vl-over'); takeFile(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]); });

  (document.fonts && document.fonts.load ? Promise.all([document.fonts.load('500 12px "Geist Mono"'), document.fonts.load('600 12px Geist')]).catch(() => {}) : Promise.resolve())
    .then(() => { root.classList.add('vl-ready'); resize(); });
}
