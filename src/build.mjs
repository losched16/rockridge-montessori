#!/usr/bin/env node
// Static site generator. Zero dependencies.  Usage: node src/build.mjs   (or: npm run build)
// Reads src/pages + src/content, writes public/**/index.html, sitemap.xml, robots.txt,
// 404.html, ../vercel.json, ../docs/CLIENT-REVIEW.md and ../docs/PHOTO-CREDITS.md.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { layout, section, btn } from './components.mjs';
import {
  SITE, CAMPUSES, CAMPUS_LIST, REVIEW, OAK_GROVE_HOST, OAK_GROVE_REDIRECTS, MAIN_REDIRECTS, PREVIEW_ERA_REDIRECTS,
} from './content/site.mjs';
import { pages } from './pages/index.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const today = new Date().toISOString().slice(0, 10);

// Cache-busting version for css/js (they are served immutable).
const hashOf = (...files) => {
  const h = crypto.createHash('sha1');
  files.forEach((f) => h.update(fs.readFileSync(path.join(PUB, f))));
  return h.digest('hex').slice(0, 8);
};
const assetV = hashOf('assets/css/styles.css', 'assets/js/site.js');

// ── Clean generated output (keep /assets) ───────────────────────────────────
for (const entry of fs.readdirSync(PUB)) {
  if (entry === 'assets') continue;
  fs.rmSync(path.join(PUB, entry), { recursive: true, force: true });
}

// ── Structured data (only facts verified in the brief / source sites) ───────
const addr = (street, c) => ({ '@type': 'PostalAddress', streetAddress: street, addressLocality: 'Oakland', addressRegion: 'CA', postalCode: c.cityLine.slice(-5), addressCountry: 'US' });
const campusSchema = (c) => ({
  '@context': 'https://schema.org',
  '@type': 'Preschool',
  name: `${SITE.name} – ${c.name}`,
  url: SITE.url + c.path,
  logo: `${SITE.url}/assets/img/logos/${c.logo}.png`,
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
  logo: `${SITE.url}/assets/img/logos/rockridge-logo.png`,
  foundingDate: String(SITE.established),
  slogan: SITE.mission,
  contactPoint: CAMPUS_LIST.map((c) => ({ '@type': 'ContactPoint', contactType: `${c.name} admissions`, telephone: c.tel, email: c.email, areaServed: 'Oakland, CA' })),
  department: CAMPUS_LIST.map((c) => ({ '@type': 'Preschool', name: c.name, url: SITE.url + c.path })),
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
  const rel = p.path === '/' ? 'public/index.html' : `public${p.path}index.html`;
  write(rel, html);
}

// 404
write(
  'public/404.html',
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
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`
);
write(
  'public/robots.txt',
  SITE.preview
    ? `# PREVIEW BUILD: all crawlers blocked. Set SITE.preview = false in src/content/site.mjs and rebuild at launch.\nUser-agent: *\nDisallow: /\n`
    : `User-agent: *\nDisallow:\n\nSitemap: ${SITE.url}/sitemap.xml\n`
);

// ── vercel.json (generated so redirects and the preview switch have one source) ──
const hostOG = [{ type: 'host', value: OAK_GROVE_HOST }];
// With trailingSlash:true Vercel appends the slash BEFORE evaluating redirects, and compiles wildcard sources
// strictly (a source like '/x/:path*' never matches '/x/y/'). So every wildcard needs a slash-terminated twin.
const both = (from) => [from + '/', from];
const redirects = [
  ...OAK_GROVE_REDIRECTS.flatMap(([from, to]) => both(from).map((source) => ({ source, has: hostOG, destination: SITE.url + to, permanent: true }))),
  { source: '/', has: hostOG, destination: `${SITE.url}/campuses/oak-grove/`, permanent: true },
  // Catch-all LAST: unmapped old Oak Grove URLs land on the Oak Grove campus page, never the homepage.
  ...both('/:path*').map((source) => ({ source, has: hostOG, destination: `${SITE.url}/campuses/oak-grove/`, permanent: true })),
  ...MAIN_REDIRECTS.flatMap(([from, to]) => both(from).map((source) => ({ source, destination: to, permanent: true }))),
  ...PREVIEW_ERA_REDIRECTS.flatMap(([from, destination]) => both(from).map((source) => ({ source, destination, permanent: false }))),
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
write('vercel.json', JSON.stringify({ outputDirectory: 'public', cleanUrls: true, trailingSlash: true, redirects, headers }, null, 2) + '\n');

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

console.log(`Built ${pages.length} pages (+404, sitemap, robots, vercel.json, docs). Preview mode: ${SITE.preview ? 'ON' : 'OFF'}. Asset version ${assetV}.`);
