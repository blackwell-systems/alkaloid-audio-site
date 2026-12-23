/* The product user manuals, read at build time from data/<product>-manual.md (the audited manuals that ship with
   the products: Vekt's and Vekt Pro's). Every manual page, the standalone primer and the PDFs render from here, so a
   refreshed manual file updates the site with no hand edits. Markdown is rendered with `marked`; the only additions
   are ids on subheadings, the site's table class, and links on the manual's own section references (the § sign). */
import fs from 'node:fs';
import path from 'node:path';
import { Marked } from 'marked';

export type ManualId = 'vekt' | 'vekt-pro';

export interface ManualSource {
  /** the manual's markdown, relative to the site root */
  file: string;
  /** where the site serves the manual's figures (its markdown refers to them as manual-figures/<file>) */
  figures: string;
}

export const MANUALS: Record<ManualId, ManualSource> = {
  vekt: { file: 'data/vekt-manual.md', figures: '/vekt/manual-figures/' },
  /* written by the private repo's tools/gen/sync-pro-manual.sh, which publishes only the passages Pro FACTS allows */
  'vekt-pro': { file: 'data/vekt-pro-manual.md', figures: '/vekt-pro/manual-figures/' },
};

const manualPath = (id: ManualId) => path.resolve(process.cwd(), MANUALS[id].file);
/** Vekt's manual (the primer's source). */
export const MANUAL_PATH = manualPath('vekt');

export interface ManualSection {
  n: number;
  /** two-digit index for the sticky section numeral */
  idx: string;
  title: string;
  /** fragment id on the manual page */
  id: string;
  /** the section's markdown body (heading and trailing rule removed) */
  md: string;
}

export interface Manual {
  id: ManualId;
  /** the site path of this manual's figures (pass to renderMarkdown as figureBase) */
  figures: string;
  title: string;
  tagline: string;
  sections: ManualSection[];
}

export const pad = (n: number) => String(n).padStart(2, '0');
export const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const fail = (msg: string, file = MANUAL_PATH): never => {
  throw new Error(`manual.ts: ${msg} (${file})`);
};

/** Trim blank lines and a trailing horizontal rule from a block of markdown. */
const tidy = (md: string) => md.replace(/^\s+/, '').replace(/(\n\s*-{3,}\s*)+$/, '').replace(/\s+$/, '');

/** A gate marker in a manual file means it was copied by hand instead of through the private repo's sync step (which
    strips held passages): fail rather than publish around it. */
function assertNoGates(src: string, file: string) {
  const at = src.split(/\r?\n/).findIndex((l) => /<!--\s*\/?gate\b/.test(l));
  if (at >= 0) fail(`gate marker at line ${at + 1}: re-sync this manual from the product repo instead of copying it`, file);
}

export function readManual(id: ManualId = 'vekt'): Manual {
  const file = manualPath(id);
  const raw = fs.readFileSync(file, 'utf8');
  assertNoGates(raw, file);
  const src = raw.replace(/<!--[\s\S]*?-->/g, '');
  const lines = src.split(/\r?\n/);

  const h1At = lines.findIndex((l) => /^# /.test(l));
  if (h1At < 0) fail('no "# " title line', file);
  const title = lines[h1At].replace(/^# /, '').trim();
  const tagline = (lines.slice(h1At + 1).find((l) => l.trim() && !/^-{3,}$/.test(l.trim())) ?? '').trim();

  const sections: ManualSection[] = [];
  let cur: { n: number; title: string; body: string[] } | null = null;
  for (const line of lines) {
    const m = line.match(/^## (\d+)\.\s+(.+?)\s*$/);
    if (m) {
      if (cur) sections.push(finish(cur));
      cur = { n: +m[1], title: m[2], body: [] };
    } else if (cur) {
      cur.body.push(line);
    }
  }
  if (cur) sections.push(finish(cur));
  if (!sections.length) fail('no "## N. Title" sections', file);
  return { id, figures: MANUALS[id].figures, title, tagline, sections };
}

function finish(s: { n: number; title: string; body: string[] }): ManualSection {
  return { n: s.n, idx: pad(s.n), title: s.title, id: slug(s.title), md: tidy(s.body.join('\n')) };
}

/** The primer is section 6 (everything between "## 6." and "## 7."). */
export function primerOf(manual: Manual): ManualSection {
  return manual.sections.find((s) => s.n === 6) ?? fail('section 6 (the primer) is missing');
}

/** Split a section's markdown at its "### " subheadings: the lead-in, then one block per subheading. */
export function splitSubsections(md: string): { lead: string; subs: { title: string; id: string; md: string }[] } {
  const parts = md.split(/^### +(.+?)\s*$/m);
  const lead = tidy(parts[0]);
  const subs = [];
  for (let i = 1; i < parts.length; i += 2) subs.push({ title: parts[i], id: slug(parts[i]), md: tidy(parts[i + 1] ?? '') });
  return { lead, subs };
}

export interface RenderOpts {
  /** id prefix for "### " subheadings, so ids stay unique across sections */
  idPrefix?: string;
  /** href for a "§N" reference; omit to leave the reference as plain text */
  sectionHref?: (n: number) => string | undefined;
  /** where this manual's figures are served (Manual.figures); default Vekt's */
  figureBase?: string;
}

const marked = new Marked({ gfm: true, breaks: false });

export function renderMarkdown(md: string, opts: RenderOpts = {}): string {
  let html = marked.parse(md, { async: false }) as string;

  // subheadings get stable ids for deep links
  html = html.replace(/<h3>([\s\S]*?)<\/h3>/g, (_, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '');
    const id = (opts.idPrefix ? `${opts.idPrefix}-` : '') + slug(text);
    return `<h3 id="${id}">${inner}</h3>`;
  });

  // the manual's figures live next to it in the repo (manual-figures/...); the site serves them from the product's
  // figure folder (copied into public/ when the manual is refreshed), from any page (manual, primer, PDF)
  html = html.replace(/(src|href)="manual-figures\//g, `$1="${opts.figureBase ?? MANUALS.vekt.figures}`);

  // links the manual makes to this site by its full address (so they also work in the repo) stay on the site
  html = html.replace(/href="https:\/\/alkaloidaudio\.com\//g, 'href="/');
  html = html.replace(/<img /g, '<img class="manual-fig" loading="lazy" ');

  // tables take the site's one table style, with a safety scroll
  html = html.replace(/<table>/g, '<div class="prose-scroll"><table class="cat">').replace(/<\/table>/g, '</table></div>');

  // the manual's own cross references
  if (opts.sectionHref) {
    html = html.replace(/§(\d+)/g, (whole, n: string) => {
      const href = opts.sectionHref!(+n);
      return href ? `<a href="${href}">${whole}</a>` : whole;
    });
  }
  return html;
}
