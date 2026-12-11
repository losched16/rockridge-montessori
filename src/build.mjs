#!/usr/bin/env node
// Static site generator. Zero dependencies.
//   npm run build            builds BOTH sites (runs this file once per site)
//   SITE_KEY=oak-grove node src/build.mjs   builds one site (default SITE_KEY=rockridge)
// Reads src/pages + src/content and writes, for the chosen site:
//   rockridge → public/ and ./vercel.json            oak-grove → sites/oak-grove/public/ and sites/oak-grove/vercel.json
// (each: **/index.html, sitemap.xml, robots.txt, 404.html). The Rockridge run also writes docs/.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { layout, section, btn } from './components.mjs';
import {
  SITE, SITE_KEY, SITE_URLS, ME, OTHER, CAMPUSES, CAMPUS_LIST, REVIEW, OAK_GROVE_REDIRECTS, MAIN_REDIRECTS, PREVIEW_ERA_REDIRECTS, campusHref,
} from './content/site.mjs';
import { pages } from './pages/index.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC_ASSETS = path.join(ROOT, 'public', 'assets'); // hand-written css/js + generated images (shared by both sites)
const PUB = path.join(ROOT, SITE.outDir === 'public' ? 'public' : SITE.outDir);
const SITE_ROOT = SITE_KEY === 'rockridge' ? ROOT : path.join(ROOT, 'sites', SITE_KEY); // holds this site's vercel.json
const today = new Date().toISOString().slice(0, 10);

// Cache-busting version for css/js (they are served immutable).
const hashOf = (...files) => {
  const h = crypto.createHash('sha1');
  files.forEach((f) => h.update(fs.readFileSync(path.join(SRC_ASSETS, f))));
  return h.digest('hex').slice(0, 8);
};
const assetV = hashOf('css/styles.css', 'js/site.js');

// ── Clean generated output ──────────────────────────────────────────────────
// Rockridge's public/ also holds the shared assets, so keep /assets there. Oak Grove's folder is fully generated.
if (SITE_KEY === 'rockridge') {
  for (const entry of fs.readdirSync(PUB)) {
    if (entry === 'assets') continue;
    fs.rmSync(path.join(PUB, entry), { recursive: true, force: true });
  }
} else {
  fs.rmSync(path.join(ROOT, 'sites', SITE_KEY), { recursive: true, force: true });
  fs.mkdirSync(PUB, { recursive: true });
}

// ── Structured data (only facts verified in the brief / source sites) ───────
const addr = (street, c) => ({ '@type': 'PostalAddress', streetAddress: street, addressLocality: 'Oakland', addressRegion: 'CA', postalCode: c.cityLine.slice(-5), addressCountry: 'US' });
const campusSchema = (c) => ({
  '@context': 'https://schema.org',
  '@type': 'Preschool',
  name: `${SITE.name} – ${c.name}`,
  url: campusHref(c).startsWith('http') ? campusHref(c) : SITE.url + c.path,
  logo: `${SITE_URLS[c.key]}/assets/img/logos/${c.logo}.png`,
  telephone: c.tel,
  email: c.email,
  parentOrganization: { '@type': 'EducationalOrganization', name: SITE.name, url: SITE.url },
  address: c.addresses.map((a) => addr(a, c)),
  ...(c.hours ? { openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '18:00' }] } : {}),
});
const orgSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/assets/img/logos/${ME.logo}.png`,
  foundingDate: String(SITE.established),
  slogan: SITE.mission,
  contactPoint: [ME].map((c) => ({ '@type': 'ContactPoint', contactType: `${c.name} admissions`, telephone: c.tel, email: c.email, areaServed: 'Oakland, CA' })),
  department: CAMPUS_LIST.map((c) => ({ '@type': 'Preschool', name: c.name, url: campusHref(c).startsWith('http') ? campusHref(c) : SITE.url + c.path })),
});
const breadcrumb = (p) => {
  if (p.path === '/') return null;
  const parts = p.path.split('/').filter(Boolean);
  const byPath = new Map(pages.map((x) => [x.path, x]));
  const items = [{ name: 'Home', url: SITE.url + '/' }];
  let acc = '';
  parts.forEach((seg) => {
    acc += `/${seg}`;
    const pg = byPath.get(acc + '/');
    if (pg) items.push({ name: pg.crumb ?? pg.title.split('|')[0].trim(), url: SITE.url + acc + '/' });
  });
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })) };
};

// ── Write pages ─────────────────────────────────────────────────────────────
const OUT = path.relative(ROOT, PUB); // 'public' or 'sites/oak-grove/public'
const write = (rel, content) => {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};

for (const p of pages) {
  const schema = [...(p.path === '/' ? [orgSchema()] : []), ...(p.campus ? [campusSchema(CAMPUSES[p.campus])] : []), ...(p.schema ?? [])];
  const bc = breadcrumb(p);
  if (bc) schema.push(bc);
  const html = layout({ ...p, schema, assetV });
  const rel = p.path === '/' ? `${OUT}/index.html` : `${OUT}${p.path}index.html`;
  write(rel, html);
}

// 404
write(
  `${OUT}/404.html`,
  layout({
    title: `Page not found | ${SITE.name}`,
    description: 'The page you were looking for could not be found.',
    path: '/404/',
    assetV,
    main: section(
      `<div class="wrap notfound"><div><p class="eyebrow" style="justify-content:center">404</p><h1>We couldn’t find that page</h1><p class="lede" style="margin:1.2rem auto 0">It may have moved. Try one of these instead.</p><div class="actions" style="justify-content:center">${btn('/', 'Back to home', 'primary')}${btn('/programs/', 'Our programs', 'ghost')}${btn('/contact/', 'Contact us', 'ghost')}</div></div></div>`,
      { tone: 'ivory' }
    ),
  })
);

// sitemap + robots
write(
  `${OUT}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`
);
write(
  `${OUT}/robots.txt`,
  SITE.preview
    ? `# PREVIEW BUILD: all crawlers blocked. Set SITE.preview = false in src/content/site.mjs and rebuild at launch.\nUser-agent: *\nDisallow: /\n`
    : `User-agent: *\nDisallow:\n\nSitemap: ${SITE.url}/sitemap.xml\n`
);

// ── vercel.json (generated so redirects and the preview switch have one source) ──
// Each site is its own Vercel project. Rockridge: repo root (vercel.json here, outputs public/).
// Oak Grove: Root Directory = sites/oak-grove (its own vercel.json, outputs sites/oak-grove/public/).
// With trailingSlash:true Vercel appends the slash BEFORE evaluating redirects, and compiles wildcard sources
// strictly (a source like '/x/:path*' never matches '/x/y/'). So every wildcard needs a slash-terminated twin.
const both = (from) => [from + '/', from];
const oldRedirects = SITE_KEY === 'rockridge' ? MAIN_REDIRECTS : OAK_GROVE_REDIRECTS;
const redirects = [
  ...oldRedirects.flatMap(([from, to]) => both(from).map((source) => ({ source, destination: to, permanent: true }))),
  ...PREVIEW_ERA_REDIRECTS[SITE_KEY].flatMap(([from, destination]) => both(from).map((source) => ({ source, destination, permanent: false }))),
];
const headers = [
  { source: '/assets/(css|js)/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
  { source: '/assets/img/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
  {
    source: '/(.*)',
    headers: [
      ...(SITE.preview ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }] : []),
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    ],
  },
];
write(path.relative(ROOT, path.join(SITE_ROOT, 'vercel.json')), JSON.stringify({ outputDirectory: 'public', cleanUrls: true, trailingSlash: true, redirects, headers }, null, 2) + '\n');

// ── Oak Grove only: copy the shared assets it actually uses ─────────────────
// (the Rockridge site keeps the full set in public/assets, which is the source of truth)
if (SITE_KEY !== 'rockridge') {
  const used = new Set(['css/styles.css', 'js/site.js', 'img/favicon-32.png', 'img/favicon-64.png', 'img/apple-touch-icon.png', 'img/og.jpg']);
  const scan = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const f = path.join(dir, e.name);
      if (e.isDirectory()) scan(f);
      else if (/\.(html|xml)$/.test(e.name)) for (const m of fs.readFileSync(f, 'utf8').matchAll(/\/assets\/([A-Za-z0-9_\-./]+\.(?:webp|png|jpg|jpeg|svg|css|js))/g)) used.add(m[1]);
    }
  };
  scan(PUB);
  let copied = 0;
  for (const rel of used) {
    const from = path.join(SRC_ASSETS, rel);
    if (!fs.existsSync(from)) continue;
    const to = path.join(PUB, 'assets', rel);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
    copied++;
  }
  console.log(`Copied ${copied} shared asset files into ${OUT}/assets`);
}

if (SITE_KEY === 'rockridge') {
// ── docs/CLIENT-REVIEW.md ───────────────────────────────────────────────────
const sevName = { high: 'Needs a decision before launch', med: 'Confirm before launch', low: 'Nice to confirm' };
const review = ['high', 'med', 'low']
  .map((sev) => {
    const items = REVIEW.filter((r) => r.sev === sev);
    return `## ${sevName[sev]}\n\n${items.map((r) => `- [ ] **${r.area}** (${r.status === 'verified' ? 'checked against the school’s current sites on 2026-11-13; re-confirm' : 'needs client answer'}): ${r.item}`).join('\n')}`;
  })
  .join('\n\n');
write(
  'docs/CLIENT-REVIEW.md',
  `# Client information requiring confirmation\n\n_Generated by \`npm run build\` from \`src/content/site.mjs\` (REVIEW). Last build: ${today}._\n\nThe site makes no claims about tuition, current enrollment/availability, staff credentials, accreditation, awards, testimonials, class sizes (other than the Oak Grove toddler figures published on the Oak Grove site), or school policies beyond what the approved copy and the school's own current websites state.\n\n${review}\n`
);

// ── docs/PHOTO-CREDITS.md ───────────────────────────────────────────────────
const photos = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/photos.json'), 'utf8')).photos;
write(
  'docs/PHOTO-CREDITS.md',
  `# Photo credits\n\nPhotos named \`old-*\` come from the school's previous website. All other photography is **stand-in stock** under the [Unsplash License](https://unsplash.com/license) (free for commercial use, no attribution required). None of it shows Rockridge or Oak Grove students, staff, or classrooms. Replace with the school's own photography before launch: swap files in \`public/assets/img/photos/\` (or edit \`src/content/photos.json\` and run \`python3 scripts/build-images.py\`).\n\n${Object.entries(photos)
    .map(([name, p]) => `- \`${name}\`: ${p.unsplash ? 'https://unsplash.com/photos/' + p.unsplash : 'from the school\'s previous website (' + p.url + ')'}`)
    .join('\n')}\n`
);

}

console.log(`[${SITE_KEY}] Built ${pages.length} pages (+404, sitemap, robots, vercel.json, docs). Preview mode: ${SITE.preview ? 'ON' : 'OFF'}. Asset version ${assetV}.`);
