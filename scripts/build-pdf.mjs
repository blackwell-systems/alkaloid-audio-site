#!/usr/bin/env node
/* Post-build: print the built manual and primer pages to PDF with headless Chrome, so the PDFs always match
   the web pages (same source, same stylesheet: src/styles/print.css).

   No dependencies. A tiny static server serves dist/ over http (so the self-hosted fonts load) and, for the
   two document pages only, adjusts the HTML it serves to Chrome:
     - adds `@page { size: A4 }` (a reader's own Cmd+P keeps their printer's paper);
     - turns root-relative links into https://alkaloidaudio.com/... so no link in the PDF points at localhost;
     - on the second pass, writes the page numbers into the contents.
   Contents page numbers take two passes: Chrome cannot compute target-counter(), but it does write a named
   destination for every in-document link target, so pass 1 is read back for the page each section starts
   on, and pass 2 prints with those numbers filled in (then is checked to have the same layout).

   Chrome: $CHROME_PATH, else the usual install locations. Any failure exits non-zero, failing the build. */
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://alkaloidaudio.com';
const DOCS = [
  { page: '/vekt/manual/', out: 'vekt/vekt-manual.pdf' },
  { page: '/vekt-pro/manual/', out: 'vekt-pro/vekt-pro-manual.pdf' },
  { page: '/learn/level-loudness-dynamics/', out: 'learn/level-loudness-dynamics.pdf' },
];
const FONTS = ['/fonts/Geist-Regular.woff2', '/fonts/Geist-Medium.woff2', '/fonts/GeistMono-Medium.woff2'];
const PRINT_TIMEOUT_MS = 120_000;

const log = (...a) => console.log('[build-pdf]', ...a);
class BuildError extends Error {}
const fail = (msg) => { throw new BuildError(msg); };

/* ---------------- Chrome ---------------- */

function findChrome() {
  const env = process.env.CHROME_PATH;
  if (env) {
    if (!fs.existsSync(env)) fail(`CHROME_PATH is set but does not exist: ${env}`);
    return env;
  }
  const candidates = process.platform === 'darwin'
    ? [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
        '/Applications/Chromium.app/Contents/MacOS/Chromium',
        path.join(os.homedir(), 'Applications/Google Chrome.app/Contents/MacOS/Google Chrome'),
      ]
    : process.platform === 'win32'
      ? [
          'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
          'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        ]
      : ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'].flatMap((n) =>
          ['/usr/bin', '/usr/local/bin', '/snap/bin', '/opt/google/chrome'].map((d) => path.join(d, n)));
  const hit = candidates.find((c) => fs.existsSync(c));
  if (!hit) fail('no Chrome or Chromium found; set CHROME_PATH to a Chrome binary');
  return hit;
}

function chromeVersion(bin) {
  try { return execFileSync(bin, ['--version'], { encoding: 'utf8', timeout: 20_000 }).trim(); }
  catch { return '(version unknown)'; }
}

function printToPdf(bin, url, outFile) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'alkaloid-pdf-'));
  const args = [
    '--headless',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--hide-scrollbars',
    '--mute-audio',
    `--user-data-dir=${profile}`,
    '--run-all-compositor-stages-before-draw',
    '--virtual-time-budget=15000',
    '--no-pdf-header-footer',
    `--print-to-pdf=${outFile}`,
  ];
  // CI runners (and root in containers) cannot always start Chrome's sandbox; the page printed is our own build
  if (process.env.CI || (process.getuid && process.getuid() === 0)) args.push('--no-sandbox');
  args.push(url);

  return new Promise((resolve, reject) => {
    const child = spawn(bin, args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let stderr = '';
    child.stderr.on('data', (d) => { stderr += d; });
    const timer = setTimeout(() => { child.kill('SIGKILL'); }, PRINT_TIMEOUT_MS);
    child.on('error', (e) => { clearTimeout(timer); reject(e); });
    child.on('exit', (code, signal) => {
      clearTimeout(timer);
      fs.rmSync(profile, { recursive: true, force: true });
      if (code === 0 && fs.existsSync(outFile)) resolve();
      else reject(new BuildError(`Chrome failed printing ${url} (code ${code}, signal ${signal})\n${stderr.slice(-2000)}`));
    });
  });
}

/* ---------------- static server over dist/ ---------------- */

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.ttf': 'font/ttf', '.woff': 'font/woff', '.woff2': 'font/woff2', '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8', '.pdf': 'application/pdf',
};

/** page path -> { id: pageNumber } for the contents, set before the second pass */
const tocPages = new Map();
/** every request the server answered: "STATUS /path" */
const seen = [];

function transformDoc(html, pagePath) {
  html = html.replace('</head>', '<style>@page { size: A4; }</style></head>');
  html = html.replace(/(<a\b[^>]*?\shref=")\/(?!\/)/g, `$1${SITE}/`);
  const nums = tocPages.get(pagePath);
  if (nums) {
    html = html.replace(/(<span class="pg" data-toc-page="([^"]+)">)(<\/span>)/g, (whole, open, id, close) =>
      (nums[id] != null ? `${open}${nums[id]}${close}` : whole));
  }
  return html;
}

function startServer() {
  const server = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://localhost');
    let rel = decodeURIComponent(u.pathname);
    let file = path.join(DIST, rel);
    if (!file.startsWith(DIST)) { res.writeHead(403).end(); seen.push(`403 ${rel}`); return; }
    if (rel.endsWith('/')) file = path.join(file, 'index.html');
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404).end(); seen.push(`404 ${rel}`); return; }
      const type = TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream';
      let body = buf;
      if (DOCS.some((d) => d.page === rel)) body = Buffer.from(transformDoc(buf.toString('utf8'), rel), 'utf8');
      res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' }).end(body);
      seen.push(`200 ${rel}`);
    });
  });
  return new Promise((resolve, reject) => {
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

/* ---------------- reading the PDF back (Chrome/Skia writes plain, uncompressed object dictionaries) ---------------- */

function readPdf(file) {
  const buf = fs.readFileSync(file);
  if (buf.subarray(0, 5).toString('latin1') !== '%PDF-') fail(`${file} is not a PDF`);
  const src = buf.toString('latin1');
  const objs = new Map();
  for (const m of src.matchAll(/(?:^|[\r\n])(\d+) 0 obj\b([\s\S]*?)endobj/g)) objs.set(+m[1], m[2]);

  // the page tree, in order: object number -> 1-based page number
  const catalog = [...objs.values()].find((b) => /\/Type\s*\/Catalog\b/.test(b)) ?? fail(`${file}: no catalog`);
  const rootRef = catalog.match(/\/Pages\s+(\d+)\s+0\s+R/) ?? fail(`${file}: no page tree`);
  const pageOf = new Map();
  const walk = (n, depth = 0) => {
    if (depth > 64) fail(`${file}: page tree too deep`);
    const b = objs.get(n) ?? fail(`${file}: missing page-tree object ${n}`);
    const kids = b.match(/\/Kids\s*\[([^\]]*)\]/);
    if (kids) for (const k of kids[1].matchAll(/(\d+)\s+0\s+R/g)) walk(+k[1], depth + 1);
    else if (/\/Type\s*\/Page\b/.test(b)) pageOf.set(n, pageOf.size + 1);
  };
  walk(+rootRef[1]);

  // named destinations: one per in-document link target
  const dests = {};
  const destsRef = catalog.match(/\/Dests\s+(\d+)\s+0\s+R/);
  const destsBody = destsRef ? objs.get(+destsRef[1]) : catalog.match(/\/Dests\s*(<<[\s\S]*?>>)/)?.[1];
  if (destsBody) {
    for (const m of destsBody.matchAll(/\/([^\s/[\]<>()]+)\s*\[\s*(\d+)\s+0\s+R/g)) {
      const name = m[1].replace(/#([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
      dests[name] = pageOf.get(+m[2]);
    }
  }
  return { bytes: buf.length, pages: pageOf.size, dests, src };
}

/* ---------------- main ---------------- */

async function main() {
  if (!fs.existsSync(DIST)) fail('dist/ does not exist; run astro build first');
  for (const d of DOCS) if (!fs.existsSync(path.join(DIST, d.page, 'index.html'))) fail(`built page missing: ${d.page}`);

  const chrome = findChrome();
  log(`chrome: ${chrome}`);
  log(`        ${chromeVersion(chrome)}`);

  const server = await startServer();
  const origin = `http://127.0.0.1:${server.address().port}`;
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'alkaloid-pdf-out-'));
  try {
    for (const doc of DOCS) {
      const html = fs.readFileSync(path.join(DIST, doc.page, 'index.html'), 'utf8');
      const ids = [...html.matchAll(/data-toc-page="([^"]+)"/g)].map((m) => m[1]);
      if (!ids.length) fail(`${doc.page}: no contents entries (data-toc-page) found`);

      // pass 1: find the page each section starts on
      seen.length = 0;
      const pass1 = path.join(work, 'pass1.pdf');
      await printToPdf(chrome, origin + doc.page, pass1);
      const p1 = readPdf(pass1);
      const missing = ids.filter((id) => p1.dests[id] == null);
      if (missing.length) fail(`${doc.page}: no PDF destination for contents entries: ${missing.join(', ')}`);
      tocPages.set(doc.page, Object.fromEntries(ids.map((id) => [id, p1.dests[id]])));

      // pass 2: the same document with the numbers written into the contents
      seen.length = 0;
      const out = path.join(DIST, doc.out);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      await printToPdf(chrome, origin + doc.page, out);
      const p2 = readPdf(out);

      // checks: the page and its fonts were served, the layout did not move, nothing points at this server
      if (!seen.includes(`200 ${doc.page}`)) fail(`${doc.page}: the page was not served to Chrome`);
      const fontMiss = FONTS.filter((f) => !seen.includes(`200 ${f}`));
      if (fontMiss.length) fail(`${doc.page}: fonts not loaded: ${fontMiss.join(', ')}`);
      if (!/\/BaseFont\s*\/[A-Z]{6}\+Geist-/.test(p2.src) || !/\/BaseFont\s*\/[A-Z]{6}\+GeistMono-/.test(p2.src))
        fail(`${doc.page}: Geist / Geist Mono are not embedded in the PDF`);
      if (p2.pages !== p1.pages) fail(`${doc.page}: page count moved between passes (${p1.pages} -> ${p2.pages})`);
      const moved = ids.filter((id) => p2.dests[id] !== p1.dests[id]);
      if (moved.length) fail(`${doc.page}: sections moved after numbering the contents: ${moved.join(', ')}`);
      if (/127\.0\.0\.1|localhost/.test(p2.src)) fail(`${doc.page}: the PDF links to the local build server`);
      if (p2.pages < 3) fail(`${doc.page}: only ${p2.pages} pages, expected a title page, contents and body`);
      const errs = seen.filter((s) => !s.startsWith('200 '));
      if (errs.length) log(`  note: ${errs.join(', ')}`);

      log(`${doc.out}: ${p2.pages} pages, ${(p2.bytes / 1024).toFixed(0)} KB; contents ${ids.map((id) => p2.dests[id]).join(' ')}`);
    }
  } finally {
    server.close();
    fs.rmSync(work, { recursive: true, force: true });
  }
}

main().catch((e) => {
  console.error(`[build-pdf] FAILED: ${e instanceof BuildError ? e.message : e.stack ?? e}`);
  process.exit(1);
});
