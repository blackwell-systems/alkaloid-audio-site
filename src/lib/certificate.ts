/* The certificate tally (rows / pass / fail / deferred) and stamp, read at build time from a public certificate the
   product's automated test generates: data/accuracy-certificate.md (Vekt) or data/accuracy-certificate-pro.md
   (Vekt Pro). Every count shown anywhere on the site comes from here, so a regenerated certificate needs no hand
   edits. Every function takes the certificate's path and defaults to Vekt's. */
import fs from 'node:fs';
import path from 'node:path';

export interface Tally { total: number; pass: number; fail: number; deferred: number }

export const CERT_PATH = path.resolve(process.cwd(), 'data/accuracy-certificate.md');
export const CERT_PRO_PATH = path.resolve(process.cwd(), 'data/accuracy-certificate-pro.md');

export function certificateTally(certPath: string = CERT_PATH): Tally {
  const md = fs.readFileSync(certPath, 'utf8');
  const line = md.split(/\r?\n/).find((l) => /^\|\s*Certificate rows\s*\|/.test(l));
  const m = line?.match(/(\d+)\s*\((\d+)\s*pass\s*\/\s*(\d+)\s*fail\s*\/\s*(\d+)\s*deferred\)/i);
  if (!m) throw new Error(`certificate.ts: cannot read the "Certificate rows" tally in ${certPath}`);
  const t = { total: +m[1], pass: +m[2], fail: +m[3], deferred: +m[4] };
  if (t.pass + t.fail + t.deferred !== t.total)
    throw new Error(`certificate.ts: tally does not add up (${line})`);
  return t;
}

export interface Stamp { version: string; generated: string }

/** The certificate's build version and generation date (UTC), read from the same stamp table. */
export function certificateStamp(certPath: string = CERT_PATH): Stamp {
  const md = fs.readFileSync(certPath, 'utf8');
  const field = (k: string) => {
    const esc = k.replace(/[()]/g, '\\$&');
    const line = md.split(/\r?\n/).find((l) => new RegExp(`^\\|\\s*${esc}\\s*\\|`).test(l));
    const v = line?.split('|')[2]?.replace(/`/g, '').trim();
    if (!v) throw new Error(`certificate.ts: cannot read "${k}" from the stamp in ${certPath}`);
    return v;
  };
  return { version: field('Build version'), generated: field('Generated (UTC)') };
}

export interface CertRow { case: string; signal: string; expected: string; measured: string; tolerance: string; verdict: string }

/** One receipt row, found by its Case cell (exact match), so quoted receipts on a product page are read from the
    certificate, never typed in. The build fails if the row is missing. */
export function certificateRow(caseId: string, certPath: string = CERT_PATH): CertRow {
  const md = fs.readFileSync(certPath, 'utf8');
  for (const l of md.split(/\r?\n/)) {
    if (!l.trim().startsWith('|')) continue;
    const c = l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((s) => s.trim());
    if (c.length === 6 && c[0] === caseId)
      return { case: c[0], signal: c[1], expected: c[2], measured: c[3], tolerance: c[4], verdict: c[5].replace(/[^A-Za-z ]/g, '').trim() };
  }
  throw new Error(`certificate.ts: no row "${caseId}" in ${certPath}`);
}
