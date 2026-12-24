/* The accuracy tests, run in a Web Worker so the page stays responsive. One worker per run: the page creates it, posts
   { product: 'vekt' | 'vekt-pro', v }, and terminates it when the run ends (or to cancel). The compiled test module
   synthesises each published test signal, measures it with the metering code and checks the reading, exactly as the
   certificate's own test does; every row is posted the moment it is recorded.

   Messages to the page:
     { type: 'loaded', ms }                                 the module is compiled and about to run
     { type: 'row', row, ms }                               one certificate row (fields below), as it is recorded
     { type: 'done', rows, summary, code, ms }              the test's own final report block (for a consistency check)
     { type: 'error', message }
   row = { group, caseId, signal, expected, measured, tolerance, verdict, bits } (verdict PASS / FAIL / DEFERRED / INFO;
   bits = the raw double behind a numeric measured value, hex, for the build's own native-vs-wasm proof, else '').
   No network beyond loading the module from this site; no audio is played. */
'use strict';
var MODULES = { 'vekt': ['vekt-compliance', 'VektCompliance'], 'vekt-pro': ['vekt-pro-compliance', 'VektProCompliance'] };

function fields(line) {
  var p = line.split('|');
  return { group: p[1], caseId: p[2], signal: p[3], expected: p[4], measured: p[5], tolerance: p[6], verdict: p[7], bits: p[8] || '' };
}

self.onmessage = function (e) {
  var spec = MODULES[e.data && e.data.product];
  if (!spec) { self.postMessage({ type: 'error', message: 'unknown product' }); return; }
  var q = e.data.v ? '?v=' + e.data.v : '';
  var t0 = performance.now();
  var ms = function () { return performance.now() - t0; };
  var finalRows = [], summary = null, started = false;
  try {
    importScripts(spec[0] + '.js' + q);
  } catch (err) { self.postMessage({ type: 'error', message: 'load' }); return; }
  self[spec[1]]({
    locateFile: function (file, dir) { return dir + file + q; },   // the glue fetches <product>-compliance.wasm from this site
    print: function (line) {
      if (line.lastIndexOf('LIVE|', 0) === 0) self.postMessage({ type: 'row', row: fields(line), ms: ms() });
      else if (line.lastIndexOf('ROW|', 0) === 0) finalRows.push(fields(line));
      else if (line.lastIndexOf('SUMMARY|', 0) === 0) summary = line;
    },
    printErr: function () {}
  }).then(function (mod) {
    started = true;
    self.postMessage({ type: 'loaded', ms: ms() });
    var code = mod._vc_run();   // the module's only export: runs the whole suite in report mode
    self.postMessage({ type: 'done', rows: finalRows, summary: summary, code: code, ms: ms() });
  }).catch(function (err) {
    self.postMessage({ type: 'error', message: started ? String(err && err.message || err) : 'load' });   // before the run = could not load
  });
};
