#!/usr/bin/env node
// Site checker. Zero dependencies. Run after a build:  npm run check   (or npm run verify)
// Fails (exit 1) on: broken internal links/anchors, missing images or alt text, heading problems,
// duplicate/overlong titles, bad meta descriptions, placeholder text, stray contact details,
// invalid JSON-LD, missing sitemap entries, bad vercel.json redirects.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SITE_KEY, ME, OTHER, CAMPUS_LIST } from './content/site.mjs';
import { pages } from './pages/index.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, SITE.outDir);
const VERCEL = path.join(SITE_KEY === 'rockridge' ? ROOT : path.join(ROOT, 'sites', SITE_KEY), 'vercel.json');
const errors = [];
const warns = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warns.push(`${page}: ${msg}`);

const fileFor = (p) => path.join(PUB, p === '/' ? 'index.html' : p.replace(/^\//, ''), p.endsWith('/') || p === '/' ? (p === '/' ? '' : 'index.html') : '');
const readPage = (p) => fs.readFileSync(p === '/' ? path.join(PUB, 'index.html') : path.join(PUB, p, 'index.html'), 'utf8');
const exists = (rel) => fs.existsSync(path.join(PUB, rel));

// Collect ids per page for anchor checks
const html = new Map();
const ids = new Map();
for (const p of pages) {
  const h = readPage(p.path);
  html.set(p.path, h);
  ids.set(p.path, new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

const allowedTel = new Set(CAMPUS_LIST.map((c) => c.tel));
const allowedMail = new Set(CAMPUS_LIST.map((c) => c.email));
const titles = new Map();
const tagText = (h, tag) => [...h.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'g'))].map((m) => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
const visibleText = (h) => h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

for (const p of pages) {
  const h = html.get(p.path);
  const name = p.path;

  // ── metadata ──
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] ?? '';
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] ?? '';
  const canon = (h.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  if (!title) err(name, 'missing <title>');
  if (title.length > 70) err(name, `title too long (${title.length}): ${title}`);
  if (titles.has(title)) err(name, `duplicate title with ${titles.get(title)}`);
  titles.set(title, name);
  if (desc.length < 90 || desc.length > 165) err(name, `meta description length ${desc.length} (want 90-165): ${desc}`);
  if (canon !== SITE.url + p.path) err(name, `canonical is ${canon}`);
  for (const tag of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type']) if (!h.includes(`property="${tag}"`)) err(name, `missing ${tag}`);
  if (SITE.preview && !h.includes('name="robots" content="noindex')) err(name, 'preview mode but no noindex meta');

  // ── headings ──
  const h1s = tagText(h, 'h1');
  if (h1s.length !== 1) err(name, `expected exactly one <h1>, found ${h1s.length}`);
  let last = 0;
  for (const m of h.matchAll(/<h([1-6])[\s>]/g)) {
    const lvl = +m[1];
    if (last && lvl > last + 1) err(name, `heading level jumps from h${last} to h${lvl}`);
    last = lvl;
  }

  // ── images ──
  for (const m of h.matchAll(/<img\b([^>]*)>/g)) {
    const a = m[1];
    if (!/\balt="/.test(a)) err(name, `<img> without alt: ${a.slice(0, 80)}`);
    if (!/\bwidth="\d+"/.test(a) || !/\bheight="\d+"/.test(a)) err(name, `<img> without width/height: ${a.slice(0, 80)}`);
    const src = (a.match(/\bsrc="([^"]+)"/) || [])[1];
    if (src && src.startsWith('/') && !exists(src.slice(1))) err(name, `missing image file ${src}`);
    for (const s of (a.match(/\bsrcset="([^"]+)"/) || [, ''])[1].split(',').map((x) => x.trim().split(' ')[0]).filter(Boolean)) if (!exists(s.slice(1))) err(name, `missing srcset file ${s}`);
  }
  for (const m of h.matchAll(/<iframe\b([^>]*)>/g)) if (!/\btitle="[^"]+"/.test(m[1])) err(name, 'iframe without title');

  // ── links ──
  for (const m of h.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    const href = (m[1].match(/\bhref="([^"]*)"/) || [])[1];
    // accessible name = text content + alt text of images inside the link
    const text = m[2].replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/g, ' $1 ').replace(/<[^>]+>/g, '').trim();
    if (href === undefined) { err(name, '<a> without href'); continue; }
    if (!text && !/aria-label=/.test(m[1]) && !/aria-hidden="true"/.test(m[1])) err(name, `link with no text: ${href}`);
    if (href.startsWith('tel:')) { if (!allowedTel.has(href.slice(4))) err(name, `unknown phone ${href}`); continue; }
    if (href.startsWith('mailto:')) { if (!allowedMail.has(href.slice(7).split('?')[0])) err(name, `unknown email ${href}`); continue; }
    if (/^https?:\/\//.test(href)) { if (!/rel="[^"]*noopener/.test(m[1]) && !href.startsWith(SITE.url)) warn(name, `external link without rel=noopener: ${href}`); continue; }
    const [pathPart, frag] = href.split('#');
    const target = pathPart === '' ? p.path : pathPart.split('?')[0];
    if (target.startsWith('/')) {
      const isAsset = /\.[a-z0-9]+$/i.test(target);
      if (isAsset ? !exists(target.slice(1)) : !html.has(target)) err(name, `broken link ${href}`);
      if (frag && html.has(target) && !ids.get(target).has(frag)) err(name, `anchor #${frag} not found on ${target}`);
    }
  }
  // same-page fragment controls
  for (const m of h.matchAll(/\baria-controls="([^"]+)"/g)) if (!ids.get(p.path).has(m[1]) ) err(name, `aria-controls target #${m[1]} missing`);

  // ── content hygiene ──
  const text = visibleText(h);
  for (const bad of [/\bTODO\b/i, /lorem ipsum/i, /\bPASTE COPY\b/i, /\[[A-Z ]{6,}[:\]]/, /\bplaceholder\b/i, /undefined/, /\[object /, /Now Enrolling/i, /COVID/i, /\bNaN\b/]) {
    if (bad.test(text)) err(name, `suspicious text matches ${bad}`);
  }
  // tuition must never be published (client decision)
  if (/\$\s?\d{1,3},\d{3}/.test(text)) err(name, 'dollar amounts present: tuition must not be published');
  // form labels
  for (const m of h.matchAll(/<(input|select|textarea)\b[^>]*\bid="([^"]+)"/g)) if (!new RegExp(`<label[^>]*for="${m[2]}"`).test(h)) err(name, `form control #${m[2]} has no <label>`);

  // ── JSON-LD ──
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { err(name, `invalid JSON-LD: ${e.message}`); }
  }
}

// ── no tuition amounts anywhere in the repo sources ──
for (const dir of ['src', 'docs', 'public']) {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  for (const f of walk(path.join(ROOT, dir))) {
    if (!/\.(mjs|md|html|css|js|json|txt|xml)$/.test(f) || f.endsWith('check.mjs')) continue;
    if (/\$\s?\d{1,3},\d{3}/.test(fs.readFileSync(f, 'utf8'))) err(path.relative(ROOT, f), 'contains a dollar amount (tuition must not be published or stored)');
  }
}

// ── sitemap / robots / vercel.json ──
const sitemap = fs.readFileSync(path.join(PUB, 'sitemap.xml'), 'utf8');
for (const p of pages) if (!sitemap.includes(`<loc>${SITE.url}${p.path}</loc>`)) err('sitemap.xml', `missing ${p.path}`);
const robots = fs.readFileSync(path.join(PUB, 'robots.txt'), 'utf8');
if (SITE.preview && !/Disallow: \/\s*$/m.test(robots)) err('robots.txt', 'preview mode but not blocking crawlers');
if (!SITE.preview && !/Sitemap:/.test(robots)) err('robots.txt', 'launch mode but no Sitemap line');
try {
  const v = JSON.parse(fs.readFileSync(VERCEL, 'utf8'));
  const routes = new Set(pages.map((p) => p.path));
  for (const r of v.redirects) {
    const dest = r.destination.replace(SITE.url, '').split('#')[0];
    if (dest.startsWith('/') && !dest.includes(':') && !routes.has(dest)) err('vercel.json', `redirect ${r.source} -> ${r.destination} does not resolve to a page`);
  }
  // Wildcard redirects need a slash-terminated twin (Vercel trailingSlash handling; see build.mjs)
  const srcs = new Set(v.redirects.map((r) => r.source));
  for (const s of srcs) if (s.includes(':path*') && !s.endsWith('/') && !srcs.has(s + '/')) err('vercel.json', `wildcard redirect ${s} has no trailing-slash twin`);
  for (const r of v.redirects) if (r.source.includes(':path*') && r.source.endsWith('/') && !srcs.has(r.source.slice(0, -1)) && !r.has) warn('vercel.json', `redirect ${r.source} has no slashless twin`);
  if (SITE.preview && !JSON.stringify(v.headers).includes('X-Robots-Tag')) err('vercel.json', 'preview mode but no X-Robots-Tag header');
} catch (e) { err('vercel.json', e.message); }
if (!exists('404.html')) err('public', 'missing 404.html');

// ── two-campus rules: each site must show only its own campus's programs and acknowledge the other campus ──
for (const p of pages) {
  const h = html.get(p.path);
  if (!h.includes('class="campusbar"')) err(p.path, 'missing two-campus bar');
  const otherHome = new RegExp(`href="${(OTHER.key === 'rockridge' ? 'https://www.rockridgemontessori.org' : 'https://oakgrove.rockridgemontessori.org').replace(/[.]/g, '\\.')}/`);
  if (!otherHome.test(h)) err(p.path, `no link to the ${OTHER.short} campus website`);
  // Programs not offered here must not appear as a program of this campus
  const forbidden = SITE_KEY === 'rockridge' ? /href="\/programs\/toddler\/"/ : /href="\/programs\/infant\/"/;
  if (forbidden.test(h)) err(p.path, `links to a program this campus does not offer`);
  if (/12[–-]36 months|12 to 36 months/.test(visibleText(h))) err(p.path, 'uses the retired "12–36 months" wording');
}
console.log(`[${SITE_KEY}] Checked ${pages.length} pages.`);
if (warns.length) console.log(`\n${warns.length} warning(s):\n  - ${warns.join('\n  - ')}`);
if (errors.length) { console.error(`\n${errors.length} error(s):\n  - ${errors.join('\n  - ')}`); process.exit(1); }
console.log(`[${SITE_KEY}] All checks passed.`);
