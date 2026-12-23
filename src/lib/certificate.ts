/* The certificate tally (rows / pass / fail / deferred), read at build time from the stamp of
   data/accuracy-certificate.md, the public certificate the product's automated test generates.
   Every count shown anywhere on the site comes from here, so a regenerated certificate needs no hand edits. */
import fs from 'node:fs';
import path from 'node:path';

export interface Tally { total: number; pass: number; fail: number; deferred: number }

export const CERT_PATH = path.resolve(process.cwd(), 'data/accuracy-certificate.md');

export function certificateTally(): Tally {
  const md = fs.readFileSync(CERT_PATH, 'utf8');
  const line = md.split(/\r?\n/).find((l) => /^\|\s*Certificate rows\s*\|/.test(l));
  const m = line?.match(/(\d+)\s*\((\d+)\s*pass\s*\/\s*(\d+)\s*fail\s*\/\s*(\d+)\s*deferred\)/i);
  if (!m) throw new Error(`certificate.ts: cannot read the "Certificate rows" tally in ${CERT_PATH}`);
  const t = { total: +m[1], pass: +m[2], fail: +m[3], deferred: +m[4] };
  if (t.pass + t.fail + t.deferred !== t.total)
    throw new Error(`certificate.ts: tally does not add up (${line})`);
  return t;
}

export interface Stamp { version: string; generated: string }

/** The certificate's build version and generation date (UTC), read from the same stamp table. */
export function certificateStamp(): Stamp {
  const md = fs.readFileSync(CERT_PATH, 'utf8');
  const field = (k: string) => {
    const esc = k.replace(/[()]/g, '\\$&');
    const line = md.split(/\r?\n/).find((l) => new RegExp(`^\\|\\s*${esc}\\s*\\|`).test(l));
    const v = line?.split('|')[2]?.replace(/`/g, '').trim();
    if (!v) throw new Error(`certificate.ts: cannot read "${k}" from the stamp in ${CERT_PATH}`);
    return v;
  };
  return { version: field('Build version'), generated: field('Generated (UTC)') };
}
