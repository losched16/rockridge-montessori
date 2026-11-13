import fs from 'node:fs';

const read = (p) => JSON.parse(fs.readFileSync(new URL(p, import.meta.url), 'utf8'));
const manifest = read('./content/photos.json').photos;
const generated = read('./content/photos.generated.json');
const logos = read('./content/logos.generated.json');

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const photoNames = () => Object.keys(manifest);
export const photoFiles = (name) => (generated[name]?.sizes ?? []).map((w) => `/assets/img/photos/${name}-${w}.webp`);

/**
 * <img> with responsive srcset. Always sets width/height (no layout shift) and an
 * explicit object-position focal point. `priority` = above-the-fold image (eager, high priority).
 */
export function img(name, { sizes = '100vw', alt, pos, priority = false } = {}) {
  const m = manifest[name];
  const g = generated[name];
  if (!m || !g) throw new Error(`Unknown photo "${name}". Add it to src/content/photos.json and run scripts/build-images.py`);
  const largest = g.sizes[g.sizes.length - 1];
  const mid = g.sizes.includes(1200) ? 1200 : largest;
  const h = Math.round((g.h * largest) / g.w);
  const srcset = g.sizes.map((w) => `/assets/img/photos/${name}-${w}.webp ${w}w`).join(', ');
  const load = priority ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
  return `<img src="/assets/img/photos/${name}-${mid}.webp" srcset="${srcset}" sizes="${sizes}" width="${largest}" height="${h}" alt="${esc(alt ?? m.alt)}" style="object-position:${pos ?? m.pos}" ${load}>`;
}

export const photoAlt = (name) => manifest[name]?.alt ?? '';

/** Client-supplied logo as a transparent, responsive <img>. `height` is the displayed height in CSS px. */
export function logo(name, { height = 72, alt = '', cls = '', priority = false } = {}) {
  const g = logos[name];
  if (!g) throw new Error(`Unknown logo "${name}". Run python3 scripts/build-logos.py`);
  const w = Math.round((height * g.w) / g.h);
  const srcset = g.sizes.map((s) => `/assets/img/logos/${name}-${s}.webp ${s}w`).join(', ');
  const src = `/assets/img/logos/${name}-${g.sizes.includes(480) ? 480 : g.sizes[g.sizes.length - 1]}.webp`;
  const load = priority ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
  return `<img${cls ? ` class="${cls}"` : ''} src="${src}" srcset="${srcset}" sizes="${w}px" width="${w}" height="${height}" alt="${esc(alt)}" ${load}>`;
}
