/* "Verify it yourself": the page side of the browser accuracy tests on /vekt/accuracy/ and /vekt-pro/accuracy/.
   Loaded only when the visitor presses Run (the inline loader in the certificate page imports it). It starts one Web
   Worker per run (verify-worker.js), which runs the compiled certificate test; each row it streams is matched to its
   certificate row on the page and filled in: the measured value from this run next to the certificate's, and its verdict.

   Matching: the certificate lists its rows by group (GROUPS below, the certificate generator's group order) and, inside a
   group, in test order, so a streamed row is (its group, its position in that group). The page stamps each certificate
   row with the same coordinates plus its raw case / signal / measured / verdict cells; a row whose case or signal does
   not line up is shown as differing, never skipped. Deferred rows are not measured by the test (here or in the
   certificate) and are never counted as passes. No network beyond this site's own files; no audio. */
export const VERSION = 1;
export const GROUPS = {
  'vekt': ['Loudness I', 'Loudness M', 'Loudness S', 'LRA', 'True-peak', 'RMS', 'DR', 'Matrix'],
  'vekt-pro': ['Loudness I', 'Loudness M', 'Loudness S', 'LRA', 'Units', 'True-peak', 'PLR/PSR', 'DR', 'Dynamics Fit', 'Events', 'Stereo', 'Spectrum', 'Spectral', 'Matrix'],
};

const VERDICT = { PASS: 'pass', FAIL: 'fail', DEFERRED: 'deferred', INFO: 'note' };
const LABEL = { pass: 'Pass', fail: 'Fail', deferred: 'Not run', note: 'Note' };
/* the certificate page's own text rules (CertificatePage.astro): strip markdown marks, a dash becomes a semicolon */
const plain = (s) => s.replace(/\*\*/g, '').replace(/`/g, '').replace(/\s+/g, ' ').trim();
const undash = (s) => s.replace(/\s*[—–]\s*/g, '; ');
const secs = (ms) => (ms / 1000).toFixed(1) + ' s';

export function mount(root, opts) {
  const product = root.getAttribute('data-product');
  const keys = GROUPS[product];
  const base = (opts && opts.base) || '/vekt-verify/';
  const $ = (s) => root.querySelector(s);
  const runBtn = $('[data-vr-run]'), stopBtn = $('[data-vr-stop]'), status = $('[data-vr-status]');
  const out = { rows: $('[data-vr-rows]'), pass: $('[data-vr-pass]'), fail: $('[data-vr-fail]'), deferred: $('[data-vr-deferred]'), time: $('[data-vr-time]') };
  const cells = Array.from(root.querySelectorAll('.vr-ladder li'));
  const trs = Array.from(document.querySelectorAll('tr[data-vr-g]'));
  const total = trs.length;
  // coordinates -> the page's row: group key (by the page's group index) + position in the group
  const byKey = new Map();
  trs.forEach((tr, i) => { tr._vrIdx = i; byKey.set(keys[+tr.dataset.vrG] + '\u0001' + tr.dataset.vrN, tr); });
  const groupsOnPage = new Set(trs.map((tr) => tr.dataset.vrG)).size;

  let worker = null, t0 = 0, timer = 0, pending = [], raf = 0, seen = new Map(), st = null;

  function reset() {
    st = { rows: 0, pass: 0, fail: 0, deferred: 0, note: 0, differ: 0, unmatched: 0 };
    seen = new Map(); pending = [];
    cells.forEach((c) => { c.className = 'w'; });
    trs.forEach((tr) => {
      tr.classList.remove('vr-done', 'vr-differ');
      const td = tr.querySelector('.vr-cell'); td.className = 'vr-cell vr-wait';
      td.querySelector('.vr-val').textContent = '';
      td.querySelector('.vr-v .label').textContent = 'Waiting';
    });
    paintCounts();
  }
  function paintCounts() {
    out.rows.textContent = st.rows + ' / ' + total;
    out.pass.textContent = st.pass; out.fail.textContent = st.fail; out.deferred.textContent = st.deferred;
  }
  function apply(row) {
    const n = seen.get(row.group) || 0; seen.set(row.group, n + 1);
    const tr = byKey.get(row.group + '\u0001' + n);
    const v = VERDICT[row.verdict] || 'fail';
    st.rows++;
    if (v === 'pass') st.pass++; else if (v === 'fail') st.fail++; else if (v === 'deferred') st.deferred++; else st.note++;
    if (!tr) { st.unmatched++; return; }
    const same = tr.dataset.vrC === row.caseId && tr.dataset.vrS === row.signal;
    const agrees = same && tr.dataset.vrM === row.measured && tr.dataset.vrV === row.verdict;
    if (!agrees) st.differ++;
    const td = tr.querySelector('.vr-cell');
    td.className = 'vr-cell vr-' + v + (agrees ? '' : ' vr-x');
    td.querySelector('.vr-val').textContent = v === 'deferred' ? '' : undash(plain(row.measured));
    td.querySelector('.vr-v .label').textContent = agrees ? LABEL[v] : LABEL[v] + ', differs from the certificate';
    tr.classList.add('vr-done'); if (!agrees) tr.classList.add('vr-differ');
    const c = cells[tr._vrIdx]; if (c) c.className = (agrees ? { pass: 'p', fail: 'f', deferred: 'd', note: 'n' }[v] : 'x');
  }
  function flush() {
    raf = 0;
    for (const r of pending) apply(r);
    pending = [];
    paintCounts();
    if (worker) status.textContent = 'Running: ' + st.rows + ' of ' + total + ' rows.';
  }
  function tick() { out.time.textContent = secs(performance.now() - t0); }
  function stopClock() { clearInterval(timer); timer = 0; }
  function end(msg) {
    if (worker) { worker.terminate(); worker = null; }
    stopClock(); flush();
    const hadFocus = document.activeElement === stopBtn;
    runBtn.disabled = false; runBtn.lastChild.textContent = 'Run again'; runBtn.hidden = false; stopBtn.hidden = true;
    if (hadFocus) runBtn.focus();
    status.textContent = msg;
    root.classList.remove('vr-running');
  }

  function run() {
    if (worker) return;
    if (keys.length !== groupsOnPage) { status.textContent = 'This page and the test do not line up, so the run cannot be shown.'; return; }
    reset();
    document.body.classList.add('vr-on');
    root.classList.add('vr-running');
    // one control at a time: Stop takes Run's place while the tests run (keyboard focus moves with it)
    const hadFocus = document.activeElement === runBtn;
    runBtn.disabled = true; runBtn.hidden = true; stopBtn.hidden = false;
    if (hadFocus) stopBtn.focus();
    status.textContent = 'Loading the tests…';
    t0 = performance.now(); tick(); timer = setInterval(tick, 100);
    try { worker = new Worker(base + 'verify-worker.js?v=' + VERSION); }
    catch (e) { end('This browser cannot run the tests.'); return; }
    worker.onerror = () => end('The tests could not load.');
    worker.onmessage = (e) => {
      const m = e.data;
      if (m.type === 'row') { pending.push(m.row); if (!raf) raf = requestAnimationFrame(flush); }
      else if (m.type === 'loaded') { status.textContent = 'Running: 0 of ' + total + ' rows.'; }
      else if (m.type === 'error') end(m.message === 'load' ? 'The tests could not load.' : 'The run stopped: ' + m.message + '.');
      else if (m.type === 'done') {
        cancelAnimationFrame(raf); flush();
        const elapsed = performance.now() - t0; out.time.textContent = secs(elapsed);
        // the streamed rows must be the test's own final report
        const finalSame = m.rows.length === st.rows;
        const tally = st.rows + ' rows: ' + st.pass + ' pass, ' + st.fail + ' fail, ' + st.deferred + ' deferred (not measured)' + (st.note ? ', ' + st.note + (st.note === 1 ? ' note' : ' notes') : '') + '.';
        const bad = st.differ + st.unmatched + Math.abs(total - st.rows) + (finalSame ? 0 : 1);
        end('Finished in ' + secs(elapsed) + '. ' + tally + ' ' + (bad
          ? bad + (bad === 1 ? ' row differs' : ' rows differ') + ' from the certificate; ' + (st.differ ? 'they are marked below.' : 'the run and the page do not line up.')
          : 'Every row is the same as the certificate’s.'));
      }
    };
    worker.postMessage({ product, v: VERSION });
  }
  runBtn.addEventListener('click', run);
  stopBtn.addEventListener('click', () => { if (worker) end('Stopped after ' + st.rows + ' of ' + total + ' rows.'); });
  return { run };
}
