#!/usr/bin/env node
/**
 * build.mjs — OFFLINE stand-in for the crown build used by this book.
 *
 * This machine has no network and no crown checkout, so `npx crown build`,
 * `npm install` and `crown layout` are not available. This script does the
 * same job with no dependencies (Node 20.11+, PrinceXML, poppler):
 *
 *   src/content/*.md  → frontmatter + Markdown → src/templates/layout.html
 *   src/styles.css    → dist/styles.css (a @page is generated from
 *                       crown.config.js ONLY if the stylesheet has none,
 *                       exactly as crown does)
 *   prince            → dist/book.pdf (raw, decoy page still attached)
 *   pdfseparate/unite → book/<TITLE>.<YYYY-MM-DD-HHMMSS>/book.pdf
 *                       (decoy stripped, the file to proof) + book.html,
 *                       styles.css, fonts/ kept beside it
 *
 * Content files are sorted by `order` (must be an unquoted YAML number —
 * anything else is ignored with a warning, as in crown); files with an
 * order come before files without; ties and the rest sort by path.
 * `template:` picks the partial named in layout.html's dispatch, and
 * `class:` / `id:` are available to partials as {{frontmatter.class}} etc.
 * Markdown support: headings, paragraphs, *em*, **strong**, `code`,
 * fenced code, - and 1. lists, > quotes, --- rules, links, images, and
 * raw HTML blocks.
 *
 * Imposition onto press sheets (`crown layout`) is NOT done here.
 *
 *   node scripts/build.mjs          full build → new snapshot under book/
 *   node scripts/build.mjs --raw    dist/ only (decoy attached), no snapshot
 *   node scripts/build.mjs <dir>    build the project in <dir> instead
 */

import { execFileSync } from 'node:child_process';
import {
  cpSync, existsSync, mkdirSync, readdirSync, readFileSync,
  rmSync, statSync, writeFileSync,
} from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';

const args = process.argv.slice(2);
const RAW_ONLY = args.includes('--raw');
const dirArg = args.find((a) => !a.startsWith('--'));
const ROOT = dirArg ? resolve(dirArg) : resolve(import.meta.dirname, '..');

const STRIP_DECOY = true; // first page is src/content/000-decoy.md

const pkg = existsSync(join(ROOT, 'package.json'))
  ? JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'))
  : {};
const TITLE = (pkg.name || basename(ROOT)).replace(/^book-/, '');

// ---- config (read as text; crown.config.js imports @romello/crown) -------
const configText = existsSync(join(ROOT, 'crown.config.js'))
  ? readFileSync(join(ROOT, 'crown.config.js'), 'utf8')
  : '';
const cfg = (key, fallback) => {
  const m = configText.match(new RegExp(`\\b${key}\\s*:\\s*['"]([^'"]*)['"]`));
  return m ? m[1] : fallback;
};
const metadata = { title: cfg('title', 'Untitled Book'), author: cfg('author', 'Unknown Author'), lang: cfg('lang', 'en') };

// ---- helpers --------------------------------------------------------------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function walk(dir, pred, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, pred, out);
    else if (pred(p)) out.push(p);
  }
  return out;
}

function parseFrontmatter(src, file) {
  const fm = {};
  let body = src;
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (m) {
    body = src.slice(m[0].length);
    for (const line of m[1].split(/\r?\n/)) {
      const kv = line.match(/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/);
      if (!kv) continue;
      let [, k, v] = kv;
      v = v.trim();
      if (/^-?\d+(\.\d+)?$/.test(v)) v = Number(v);
      else if (/^(['"]).*\1$/.test(v)) v = v.slice(1, -1);
      else if (v === 'true' || v === 'false') v = v === 'true';
      fm[k] = v;
    }
  }
  if ('order' in fm && typeof fm.order !== 'number') {
    console.warn(`⚠️  ${relative(ROOT, file)}: "order" must be a number — ignored`);
    delete fm.order;
  }
  if ('title' in fm) fm.title = String(fm.title);
  return { fm, body };
}

function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => { codes.push(`<code>${esc(c)}</code>`); return `\u0000${codes.length - 1}\u0000`; });
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1">');
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>');
  s = s.replace(/(^|[^\w])_([^_\s][^_]*?)_(?!\w)/g, '$1<em>$2</em>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[+i]);
  return s;
}

const BLOCK_TAGS = /^<\/?(p|div|blockquote|aside|section|figure|figcaption|footer|header|ul|ol|li|table|pre|h[1-6]|hr|nav|dl|span class="page)\b/i;

function markdown(src) {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    // fenced code
    if (/^```/.test(line)) {
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      out.push(`<pre><code>${esc(buf.join('\n'))}\n</code></pre>`);
      continue;
    }
    // raw HTML block: until blank line
    if (BLOCK_TAGS.test(line.trim())) {
      const buf = [];
      while (i < lines.length && lines[i].trim()) buf.push(lines[i++]);
      out.push(buf.join('\n'));
      continue;
    }
    const h = line.match(/^(#{1,6})\s+(.*?)\s*#*$/);
    if (h) { out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); i++; continue; }
    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) { out.push('<hr>'); i++; continue; }
    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && lines[i].trim() && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
      out.push(`<blockquote>\n${markdown(buf.join('\n'))}\n</blockquote>`);
      continue;
    }
    if (/^\s*[-*+]\s+/.test(line) || /^\s*\d+[.)]\s+/.test(line)) {
      const ordered = /^\s*\d+[.)]\s+/.test(line);
      const re = ordered ? /^\s*\d+[.)]\s+/ : /^\s*[-*+]\s+/;
      const items = [];
      while (i < lines.length && lines[i].trim()) {
        if (re.test(lines[i])) items.push(lines[i].replace(re, ''));
        else items[items.length - 1] += ' ' + lines[i].trim();
        i++;
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>\n${items.map((t) => `<li>${inline(t)}</li>`).join('\n')}\n</${tag}>`);
      continue;
    }
    // paragraph
    const buf = [];
    while (
      i < lines.length && lines[i].trim() &&
      !/^(#{1,6}\s|```|>\s?)/.test(lines[i]) && !BLOCK_TAGS.test(lines[i].trim()) &&
      !/^\s*([-*_])(\s*\1){2,}\s*$/.test(lines[i])
    ) buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join('\n'))}</p>`);
  }
  return out.join('\n');
}

// ---- content --------------------------------------------------------------
const contentDir = join(ROOT, 'src/content');
const files = walk(contentDir, (p) => p.endsWith('.md'));
if (!files.length) throw new Error(`No Markdown files in ${relative(process.cwd(), contentDir) || contentDir}`);
const content = files.map((f) => {
  const { fm, body } = parseFrontmatter(readFileSync(f, 'utf8'), f);
  return { path: relative(ROOT, f), frontmatter: fm, html: markdown(body) };
});
content.sort((a, b) => {
  const ao = typeof a.frontmatter.order === 'number', bo = typeof b.frontmatter.order === 'number';
  if (ao && bo && a.frontmatter.order !== b.frontmatter.order) return a.frontmatter.order - b.frontmatter.order;
  if (ao !== bo) return ao ? -1 : 1;
  return a.path.localeCompare(b.path);
});

// ---- template -------------------------------------------------------------
const tplDir = join(ROOT, 'src/templates');
let layout = readFileSync(join(tplDir, 'layout.html'), 'utf8').replace(/\{\{!--[\s\S]*?--\}\}/g, '');
const partials = {};
for (const p of walk(join(tplDir, 'partials'), (q) => /\.(html|hbs)$/.test(q))) {
  partials[basename(p).replace(/\.(html|hbs)$/, '')] = readFileSync(p, 'utf8');
}
const eachM = layout.match(/\{\{#each content\}\}([\s\S]*?)\{\{\/each\}\}/);
if (!eachM) throw new Error('layout.html needs a {{#each content}} … {{/each}} block');
const dispatch = [...eachM[1].matchAll(/eq frontmatter\.template "([^"]+)"\)\}\}\s*\{\{>\s*([\w-]+)\s+this\}\}/g)]
  .map(([, t, p]) => [t, p]);
const defM = eachM[1].match(/\{\{else\}\}\s*\{\{>\s*([\w-]+)\s+this\}\}/);
const fallback = defM ? defM[1] : null;

const fill = (tpl, entry) =>
  tpl
    .replace(/\{\{\{html\}\}\}/g, () => entry.html)
    .replace(/\{\{frontmatter\.([\w-]+)\}\}/g, (_, k) => esc(entry.frontmatter[k] ?? ''))
    .replace(/\{\{metadata\.([\w-]+)\}\}/g, (_, k) => esc(metadata[k] ?? ''));

const body = content.map((entry) => {
  const hit = dispatch.find(([t]) => t === entry.frontmatter.template);
  const name = hit ? hit[1] : fallback;
  if (!name || !partials[name]) throw new Error(`No partial "${name}" for ${entry.path}`);
  return fill(partials[name], entry).trimEnd();
}).join('\n');

const html = layout
  .replace(eachM[0], () => body)
  .replace(/\{\{metadata\.([\w-]+)\}\}/g, (_, k) => esc(metadata[k] ?? ''))
  .replace(/^\s*\n/gm, '');

// ---- write dist -------------------------------------------------------------
const dist = join(ROOT, 'dist');
mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, 'book.html'), html);

let css = readFileSync(join(ROOT, 'src/styles.css'), 'utf8');
if (!/@page\s*\{/.test(css)) {
  const size = cfg('size', 'A4');
  const mg = (k) => cfg(k, '2cm');
  css = `@page {\n  size: ${size};\n  margin-top: ${mg('top')};\n  margin-bottom: ${mg('bottom')};\n  margin-inside: ${mg('inside')};\n  margin-outside: ${mg('outside')};\n}\n\n` + css;
}
writeFileSync(join(dist, 'styles.css'), css);
if (existsSync(join(ROOT, 'src/fonts'))) cpSync(join(ROOT, 'src/fonts'), join(dist, 'fonts'), { recursive: true });
for (const base of [contentDir, tplDir]) {
  for (const img of walk(base, (p) => /\.(png|jpe?g|gif|svg|webp)$/i.test(p))) {
    const to = join(dist, relative(base, img));
    mkdirSync(dirname(to), { recursive: true });
    cpSync(img, to);
  }
}

const rawPdf = join(dist, 'book.pdf');
execFileSync('prince', [join(dist, 'book.html'), '-o', rawPdf, '--pdf-title', metadata.title, '--pdf-author', metadata.author], { stdio: 'inherit' });

const info = (pdf) => {
  const t = execFileSync('pdfinfo', [pdf], { encoding: 'utf8' });
  const pages = +t.match(/Pages:\s+(\d+)/)[1];
  const [, w, h] = t.match(/Page size:\s+([\d.]+) x ([\d.]+)/);
  return { pages, w: +(w / 72).toFixed(3), h: +(h / 72).toFixed(3) };
};

if (RAW_ONLY) {
  const r = info(rawPdf);
  console.log(`\n📄 ${relative(ROOT, rawPdf)} (${r.pages} pages incl. decoy, ${r.w} × ${r.h} in)`);
  process.exit(0);
}

// ---- strip the decoy, snapshot ------------------------------------------------
const d = new Date();
const p2 = (n) => String(n).padStart(2, '0');
const stamp = `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}-${p2(d.getHours())}${p2(d.getMinutes())}${p2(d.getSeconds())}`;
let snap = join(ROOT, 'book', `${TITLE}.${stamp}`);
for (let n = 2; existsSync(snap); n++) snap = join(ROOT, 'book', `${TITLE}.${stamp}-${n}`); // never overwrite
mkdirSync(snap, { recursive: true });
const bookPdf = join(snap, 'book.pdf');

const rawInfo = info(rawPdf);
if (STRIP_DECOY && rawInfo.pages > 1) {
  const tmp = join(dist, '.strip');
  rmSync(tmp, { recursive: true, force: true });
  mkdirSync(tmp, { recursive: true });
  execFileSync('pdfseparate', ['-f', '2', rawPdf, join(tmp, 'p-%04d.pdf')]);
  const parts = readdirSync(tmp).sort().map((f) => join(tmp, f));
  if (parts.length === 1) cpSync(parts[0], bookPdf);
  else execFileSync('pdfunite', [...parts, bookPdf]);
  rmSync(tmp, { recursive: true, force: true });
} else {
  cpSync(rawPdf, bookPdf);
}
for (const a of ['book.html', 'styles.css', 'fonts']) {
  if (existsSync(join(dist, a))) cpSync(join(dist, a), join(snap, a), { recursive: true });
}

const { pages, w, h } = info(bookPdf);
if (pages % 4 !== 0) {
  console.warn(
    `⚠️  ${pages} pages after stripping the decoy — not a multiple of 4. ` +
      'Add or remove a blank page in src/content/ (before the back cover) before printing.'
  );
}
console.log(`\n📕 ${relative(ROOT, bookPdf)} (${pages} pages, ${w} × ${h} in${STRIP_DECOY ? ', decoy stripped' : ''})`);
console.log('   (offline build: imposition with `crown layout` is not available here)');
