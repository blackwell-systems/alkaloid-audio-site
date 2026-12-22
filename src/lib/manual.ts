/* The Vekt user manual, read at build time from data/vekt-manual.md (the audited manual that ships with the
   product). The manual page and the standalone primer both render from here, so a refreshed manual file
   updates the site with no hand edits. Markdown is rendered with `marked`; the only additions are ids on
   subheadings, the site's table class, and links on the manual's own section references (the § sign). */
import fs from 'node:fs';
import path from 'node:path';
import { Marked } from 'marked';

export const MANUAL_PATH = path.resolve(process.cwd(), 'data/vekt-manual.md');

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
  title: string;
  tagline: string;
  sections: ManualSection[];
}

export const pad = (n: number) => String(n).padStart(2, '0');
export const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const fail = (msg: string): never => {
  throw new Error(`manual.ts: ${msg} (${MANUAL_PATH})`);
};

/** Trim blank lines and a trailing horizontal rule from a block of markdown. */
const tidy = (md: string) => md.replace(/^\s+/, '').replace(/(\n\s*-{3,}\s*)+$/, '').replace(/\s+$/, '');

export function readManual(): Manual {
  const src = fs.readFileSync(MANUAL_PATH, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const lines = src.split(/\r?\n/);

  const h1At = lines.findIndex((l) => /^# /.test(l));
  if (h1At < 0) fail('no "# " title line');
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
  if (!sections.length) fail('no "## N. Title" sections');
  return { title, tagline, sections };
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

  // the manual's figures live next to it in the repo (manual-figures/...); the site serves them from
  // /vekt/manual-figures/ (copied into public/ when the manual is refreshed), from any page (manual, primer, PDF)
  html = html.replace(/(src|href)="manual-figures\//g, '$1="/vekt/manual-figures/');
  html = html.replace(/<img /g, '<img class="manual-fig" loading="lazy" ');

  // tables (none today) take the site's one table style, with a safety scroll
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
