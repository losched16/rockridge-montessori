// Reusable components. Each returns an HTML string. Pages compose these;
// header/footer/CTAs/forms are defined once so a nav change is a one-line edit.

import { SITE, CAMPUSES, CAMPUS_LIST, NAV, FORMS, PROGRAMS, tourHref, mapsEmbed, mapsLink, upcomingEvents } from './content/site.mjs';
import { img, esc } from './photos.mjs';

export { esc };

// ── Icons (inline, decorative) ──────────────────────────────────────────────
const I = {
  chevron: '<svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true" focusable="false"><path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrow: '<svg viewBox="0 0 16 10" width="16" height="10" aria-hidden="true" focusable="false"><path d="M1 5h13M10 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  phone: '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5.2 2.5h2.6l1.2 3.4-1.7 1.2a9.3 9.3 0 0 0 4.6 4.6l1.2-1.7 3.4 1.2v2.6a1.6 1.6 0 0 1-1.7 1.6A12.9 12.9 0 0 1 3.6 4.2 1.6 1.6 0 0 1 5.2 2.5Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  mail: '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><rect x="2.5" y="4.5" width="15" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m3 5.5 7 5.5 7-5.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  pin: '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M10 18s5.5-5 5.5-9.2A5.5 5.5 0 0 0 4.5 8.8C4.5 13 10 18 10 18Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><circle cx="10" cy="8.7" r="2" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
};

const isExternal = (href) => /^https?:\/\//.test(href);

// ── Primitives ──────────────────────────────────────────────────────────────
export function btn(href, label, variant = 'primary') {
  const ext = isExternal(href) ? ' rel="noopener"' : '';
  return `<a class="btn btn--${variant}" href="${esc(href)}"${ext}>${label}</a>`;
}
export const link = (href, label) => `<a class="link-arrow" href="${esc(href)}">${label}${I.arrow}</a>`;
export const eyebrow = (t) => (t ? `<p class="eyebrow">${t}</p>` : '');
export const actions = (ctas = []) =>
  ctas.length ? `<div class="actions">${ctas.map((c) => btn(c.href, c.label, c.variant)).join('')}</div>` : '';

export function media(photo, { ratio = '32', sizes = '(min-width: 900px) 50vw, 100vw', priority = false, arch = false, alt, pos, cls = '' } = {}) {
  return `<figure class="ph r-${ratio}${arch ? ' arch' : ''}${cls ? ' ' + cls : ''}">${img(photo, { sizes, priority, alt, pos })}</figure>`;
}

export const section = (inner, { tone = 'ivory', cls = '', id = '', label } = {}) =>
  `<section class="section section--${tone}${cls ? ' ' + cls : ''}"${id ? ` id="${id}"` : ''}${label ? ` aria-labelledby="${label}"` : ''}>${inner}</section>`;

// ── Layout ──────────────────────────────────────────────────────────────────
export function layout({ title, description, path, main, ogImage = '/assets/img/og.jpg', schema = [], campus = null, assetV = '1' }) {
  const url = SITE.url + path;
  const robots = SITE.preview ? '\n<meta name="robots" content="noindex, nofollow">' : '';
  const ld = schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">${robots}
<meta name="theme-color" content="#03045E">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=DM+Serif+Display:ital@0;1&display=swap">
<link rel="stylesheet" href="/assets/css/styles.css?v=${assetV}">
${ld}
</head>
<body${campus ? ` data-campus="${campus}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
${header(path)}
<main id="main">
${main}
</main>
${footer()}
${mobileBar(campus)}
<script src="/assets/js/site.js?v=${assetV}" defer></script>
</body>
</html>
`;
}

// ── Header ──────────────────────────────────────────────────────────────────
const navIsCurrent = (item, path) => {
  if (item.href === path) return true;
  return (item.children ?? []).some((c) => c.href !== '/' && path.startsWith(c.href));
};

export function header(path) {
  const items = NAV.map((item, i) => {
    const cur = navIsCurrent(item, path);
    const ariaCur = item.href === path ? ' aria-current="page"' : '';
    if (!item.children) {
      return `<li class="nav__item"><a class="nav__link${cur ? ' is-current' : ''}" href="${item.href}"${ariaCur}>${item.label}</a></li>`;
    }
    const subs = item.children
      .map((c) => `<li><a href="${c.href}"${c.href === path ? ' aria-current="page"' : ''}>${c.label}</a></li>`)
      .join('');
    return `<li class="nav__item has-sub">
<a class="nav__link${cur ? ' is-current' : ''}" href="${item.href}"${ariaCur}>${item.label}</a><button class="nav__toggle" type="button" aria-expanded="false" aria-controls="sub-${i}"><span class="sr-only">${item.label} submenu</span>${I.chevron}</button>
<ul class="subnav" id="sub-${i}">${subs}</ul></li>`;
  }).join('\n');

  const mobile = NAV.map((item) => {
    if (!item.children) return `<li><a href="${item.href}">${item.label}</a></li>`;
    const hasOverview = item.children.some((c) => c.href === item.href);
    const first = hasOverview ? '' : `<li><a href="${item.href}">All ${item.label.replace(/^Our /, '').toLowerCase()}</a></li>`;
    const subs = item.children.map((c) => `<li><a href="${c.href}">${c.label}</a></li>`).join('');
    return `<li><details${navIsCurrent(item, path) ? ' open' : ''}><summary>${item.label}${I.chevron}</summary><ul>${first}${subs}</ul></details></li>`;
  }).join('\n');

  const phones = CAMPUS_LIST.map(
    (c) => `<a href="tel:${c.tel}">${I.phone}<span><span class="sr-only">Call </span>${c.short}<br><strong>${c.phone}</strong></span></a>`
  ).join('');

  return `<header class="site-header" data-header>
<div class="wrap header-row">
<a class="brand" href="/" aria-label="${esc(SITE.name)}, home"><img class="brand__logo" src="/assets/img/rockridge-quail.png" alt="" width="63" height="44"><span class="brand__name">Rockridge Montessori</span></a>
<nav class="nav" aria-label="Primary"><ul>
${items}
</ul></nav>
<a class="btn btn--primary header-cta" href="/schedule-a-tour/">Schedule a Tour</a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-nav"><span class="menu-btn__label">Menu</span><span class="menu-btn__bars" aria-hidden="true"><i></i><i></i></span></button>
</div>
<div class="mobile-nav" id="mobile-nav" hidden>
<div class="wrap">
<ul class="mobile-nav__list">
${mobile}
</ul>
<a class="btn btn--primary btn--block" href="/schedule-a-tour/">Schedule a Tour</a>
<div class="mobile-nav__phones">${phones}</div>
</div>
</div>
</header>`;
}

// ── Footer ──────────────────────────────────────────────────────────────────
export function footer() {
  const col = (title, links) =>
    `<nav class="footer__col" aria-label="${esc(title)}"><h2 class="footer__h">${title}</h2><ul>${links.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></nav>`;
  const campus = (c) => `<div class="footer__campus">
<h3>${c.name}</h3>
<p>${c.addresses.join('<br>')}<br>${c.cityLine}</p>
${c.hours ? `<p>${c.hours}</p>` : ''}
<p><a href="tel:${c.tel}">${c.phone}</a><br><a href="mailto:${c.email}">${c.email}</a></p>
</div>`;
  return `<footer class="footer">
<div class="wrap">
<div class="footer__grid">
<div class="footer__brand">
<a class="footer__logo" href="/" aria-label="${esc(SITE.name)}, home"><img src="/assets/img/rockridge-quail.png" alt="" width="63" height="44" loading="lazy"><span>Rockridge Montessori</span></a>
<p>A family-owned Montessori school serving Oakland families since ${SITE.established}.</p>
${btn('/schedule-a-tour/', 'Schedule a Tour', 'light')}
</div>
${col('Programs', [['/programs/', 'Programs overview'], ['/programs/toddler/', 'Toddler'], ['/programs/preschool/', 'Preschool / Primary'], ['/programs/kindergarten/', 'TK &amp; Kindergarten']])}
${col('Learn more', [['/about/', 'About'], ['/montessori-method/', 'Montessori Method'], ['/curriculum/', 'Curriculum'], ['/campuses/', 'Our Campuses']])}
${col('Admissions', [['/admissions/', 'Admissions overview'], ['/admissions/how-to-apply/', 'How to apply'], ['/tuition/', 'Tuition'], ['/schedule-a-tour/', 'Schedule a tour'], ['/contact/', 'Contact']])}
</div>
<div class="footer__campuses">
${CAMPUS_LIST.map(campus).join('\n')}
</div>
<p class="footer__legal">&copy; ${new Date().getFullYear()} ${esc(SITE.name)}. Oakland, California.</p>
</div>
</footer>`;
}

// Mobile action bar: contacting admissions should be one tap away.
export function mobileBar(campusKey) {
  const c = campusKey ? CAMPUSES[campusKey] : null;
  const call = c
    ? `<a class="btn btn--ghost" href="tel:${c.tel}">${I.phone}<span>Call ${c.short}</span></a>`
    : `<a class="btn btn--ghost" href="/contact/#call">${I.phone}<span>Call</span></a>`;
  return `<nav class="mobile-bar" aria-label="Contact admissions" data-mobile-bar>${call}<a class="btn btn--primary" href="${tourHref(campusKey)}">Schedule a Tour</a></nav>`;
}

// ── Heroes ──────────────────────────────────────────────────────────────────
const heroCopy = ({ eyebrow: e, h1, lede, ctas, trust }) =>
  `${eyebrow(e)}<h1>${h1}</h1><div class="lede">${lede}</div>${actions(ctas)}${trust ? `<p class="hero__trust">${trust}</p>` : ''}`;

export function heroSplit({ photo, ratio = '45', arch = false, reverse = false, pos, alt, ...copy }) {
  const long = copy.h1.replace(/<[^>]+>/g, '').length > 40; // long headlines get a wider text column
  return `<section class="hero hero--split${reverse ? ' hero--reverse' : ''}${long ? ' hero--long' : ''}"><div class="wrap hero__grid">
<div class="hero__copy">${heroCopy(copy)}</div>
<div class="hero__media">${media(photo, { ratio, arch, pos, alt, priority: true, sizes: '(min-width: 900px) 46vw, 100vw' })}</div>
</div></section>`;
}

export function heroFull({ photo, pos, alt, ...copy }) {
  return `<section class="hero hero--full">
<div class="hero__bg">${img(photo, { sizes: '100vw', priority: true, pos, alt })}</div>
<div class="wrap hero__inner"><div class="hero__copy hero__copy--light">${heroCopy(copy)}</div></div>
</section>`;
}

export function heroCentered({ wide, ...copy }) {
  const w = wide ? `<div class="wrap hero__wide">${media(wide.photo, { ratio: wide.ratio ?? '21', priority: true, sizes: '(min-width: 1240px) 1240px, 100vw', pos: wide.pos, alt: wide.alt })}</div>` : '';
  return `<section class="hero hero--centered"><div class="wrap"><div class="hero__copy">${heroCopy(copy)}</div></div>${w}</section>`;
}

// ── Content sections ────────────────────────────────────────────────────────
export function imageText({ eyebrow: e, h2, body, photo, ratio = '54', reverse = false, ctas, tone = 'ivory', pos, alt, inset, id }) {
  const insetHtml = inset
    ? `<figure class="ph r-43 split__inset">${img(inset.photo, { sizes: '(min-width: 900px) 20vw, 40vw', pos: inset.pos, alt: inset.alt })}</figure>`
    : '';
  return section(
    `<div class="wrap split${reverse ? ' split--reverse' : ''}">
<div class="split__media">${media(photo, { ratio, pos, alt })}${insetHtml}</div>
<div class="split__copy">${eyebrow(e)}<h2>${h2}</h2><div class="prose">${body}</div>${actions(ctas)}</div>
</div>`,
    { tone, id }
  );
}

// Text-only editorial block: eyebrow + H2 in the left column, copy on the right.
export function textBlock({ eyebrow: e, h2, body, tone = 'ivory', ctas, id }) {
  return section(
    `<div class="wrap textblock">
<div class="textblock__head">${eyebrow(e)}<h2>${h2}</h2></div>
<div class="textblock__body"><div class="prose">${body}</div>${actions(ctas)}</div>
</div>`,
    { tone, id }
  );
}

export function statement({ eyebrow: e, text, sub, tone = 'navy', id }) {
  return section(
    `<div class="wrap statement">${eyebrow(e)}<p class="statement__text">${text}</p>${sub ? `<p class="statement__sub">${sub}</p>` : ''}</div>`,
    { tone, id, cls: 'section--statement' }
  );
}

export function quote({ text, attribution }) {
  return section(
    `<div class="wrap quote"><span class="rule" aria-hidden="true"></span><blockquote><p>${text}</p></blockquote><p class="quote__by">${attribution}</p></div>`,
    { tone: 'cream', cls: 'section--quote' }
  );
}

export function features(items, { numbered = true, cols = 2 } = {}) {
  return `<ol class="features features--${cols}">${items
    .map((it, i) => `<li>${numbered ? `<span class="features__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>` : ''}<h3>${it.title}</h3><p>${it.text}</p></li>`)
    .join('')}</ol>`;
}

export function programCards(keys = ['toddler', 'preschool', 'kindergarten']) {
  return `<div class="pcards">${keys
    .map((k) => {
      const p = PROGRAMS[k];
      return `<a class="pcard" href="${p.path}">
<figure class="ph r-43">${img(p.photo, { sizes: '(min-width: 900px) 33vw, 100vw' })}</figure>
<div class="pcard__body"><p class="pcard__meta">${p.badge}</p><h3>${p.name}</h3><p>${p.summary}</p><span class="link-arrow">${p.cta}${I.arrow}</span></div>
</a>`;
    })
    .join('')}</div>`;
}

export function campusPanels({ withTour = true } = {}) {
  const info = {
    rockridge: { photo: 'room-shelves', pos: '50% 50%', blurb: 'Serving Oakland families since 1986, our original Rockridge locations provide warm, engaging Montessori environments for children in their earliest years through kindergarten.', ages: 'Approximately 12 months through age six' },
    'oak-grove': { photo: 'room', pos: '50% 50%', blurb: 'Opened in 2020, Oak Grove offers a welcoming, year-round Montessori environment in Oakland’s Oak Knoll neighborhood, with toddler, preschool, and kindergarten programming.', ages: 'Toddler, preschool, and kindergarten' },
  };
  return `<div class="cpanels">${CAMPUS_LIST.map((c) => {
    const i = info[c.key];
    return `<article class="cpanel">
<a class="cpanel__img" href="${c.path}" tabindex="-1" aria-hidden="true"><figure class="ph r-32">${img(i.photo, { sizes: '(min-width: 900px) 50vw, 100vw', pos: i.pos })}</figure></a>
<div class="cpanel__body">
<p class="eyebrow">${c.area}${c.key === 'rockridge' ? '' : ' neighborhood'}</p>
<h3><a href="${c.path}">${c.name}</a></h3>
<p>${i.blurb}</p>
<dl class="meta"><div><dt>Location</dt><dd>${c.addresses.join('<br>')}<br>${c.cityLine}</dd></div><div><dt>Programs</dt><dd>${i.ages}</dd></div></dl>
<div class="actions">${btn(c.path, `Explore ${c.short}`, 'ghost')}${withTour ? btn(tourHref(c.key), c.key === 'rockridge' ? 'Tour Rockridge' : 'Tour Oak Grove', 'primary') : ''}</div>
</div>
</article>`;
  }).join('')}</div>`;
}

export function faq(items, { eyebrow: e = 'QUESTIONS', h2 = 'Frequently Asked Questions', tone = 'cream', id = 'faq' } = {}) {
  return section(
    `<div class="wrap textblock">
<div class="textblock__head">${eyebrow(e)}<h2>${h2}</h2></div>
<div class="textblock__body faq">${items
      .map((q) => `<details class="faq__item"><summary><span>${q.q}</span><i aria-hidden="true"></i></summary><div class="faq__a prose">${q.a}</div></details>`)
      .join('')}</div>
</div>`,
    { tone, id }
  );
}

export function timeline(steps, { h2, eyebrow: e, tone = 'ivory', lede } = {}) {
  return section(
    `<div class="wrap">
${h2 ? `<div class="section__head">${eyebrow(e)}<h2>${h2}</h2>${lede ? `<p class="lede">${lede}</p>` : ''}</div>` : ''}
<ol class="timeline">${steps
      .map((s, i) => `<li class="timeline__step"><span class="timeline__n" aria-hidden="true">${i + 1}</span><div><h3>${s.title}</h3><p>${s.text}</p></div></li>`)
      .join('')}</ol>
</div>`,
    { tone }
  );
}

// A short horizontal "how it works" strip (used for the Montessori learning process).
export function processStrip(steps, { eyebrow: e, h2, lede, tone = 'white' } = {}) {
  return section(
    `<div class="wrap"><div class="section__head section__head--center">${eyebrow(e)}<h2>${h2}</h2>${lede ? `<p class="lede">${lede}</p>` : ''}</div>
<ol class="process">${steps
      .map((s, i) => `<li><span class="process__n" aria-hidden="true">${i + 1}</span><h3>${s.title}</h3><p>${s.text}</p></li>`)
      .join('')}</ol></div>`,
    { tone }
  );
}

export function gallery(items, { eyebrow: e, h2, tone = 'ivory' } = {}) {
  return section(
    `<div class="wrap">${h2 ? `<div class="section__head">${eyebrow(e)}<h2>${h2}</h2></div>` : ''}
<div class="gallery">${items
      .map((g) => `<figure class="ph gallery__item g-${g.span ?? 'a'} r-${g.ratio ?? '43'}">${img(g.photo, { sizes: '(min-width: 900px) 33vw, 50vw', pos: g.pos, alt: g.alt })}</figure>`)
      .join('')}</div></div>`,
    { tone }
  );
}

// Curriculum-style grid of image-led tiles (not generic cards: photo + title + one line).
export function tiles(items, { cols = 3 } = {}) {
  return `<ul class="tiles tiles--${cols}">${items
    .map((t) => {
      const inner = `<figure class="ph r-43">${img(t.photo, { sizes: '(min-width: 900px) 33vw, 100vw', pos: t.pos })}</figure><div class="tile__body"><h3>${t.title}</h3><p>${t.text}</p>${t.href ? `<span class="link-arrow">${t.cta ?? 'Learn more'}${I.arrow}</span>` : ''}</div>`;
      return `<li>${t.href ? `<a class="tile" href="${t.href}">${inner}</a>` : `<div class="tile">${inner}</div>`}</li>`;
    })
    .join('')}</ul>`;
}

export function tourCta({ eyebrow: e = 'VISIT US', h2, text, campus = null, photo = 'calm-table', pos, primary = 'Schedule a Tour', secondary = { href: '/contact/', label: 'Contact Admissions' } }) {
  return `<section class="section section--cta"><div class="cta__bg">${img(photo, { sizes: '100vw', pos })}</div>
<div class="wrap cta"><div class="cta__copy">${eyebrow(e)}<h2>${h2}</h2><p>${text}</p>
<div class="actions">${btn(tourHref(campus), primary, 'light')}${secondary ? btn(secondary.href, secondary.label, 'outline-light') : ''}</div></div></div></section>`;
}

// ── Contact blocks, map, forms ──────────────────────────────────────────────
export function contactCard(c, { showHours = true } = {}) {
  return `<div class="ccard">
<h3>${c.name}</h3>
<ul class="ccard__list">
<li>${I.phone}<a href="tel:${c.tel}">${c.phone}</a></li>
<li>${I.mail}<a href="mailto:${c.email}">${c.email}</a></li>
<li>${I.pin}<span>${c.addresses.join('<br>')}<br>${c.cityLine}</span></li>
${showHours && c.hours ? `<li class="ccard__hours"><span class="sr-only">Hours: </span>${c.hours}</li>` : ''}
</ul>
</div>`;
}

export function map(c, { title } = {}) {
  return `<div class="map"><iframe title="${esc(title ?? `Map of ${c.name}`)}" src="${mapsEmbed(c)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" width="600" height="400"></iframe></div>`;
}
export const directionsLink = (q, label = 'Get directions') => `<a class="link-arrow" href="${mapsLink(q)}" rel="noopener">${label}${I.arrow}</a>`;

export function contactForm({ purpose = 'contact', defaultCampus = '', idp = 'cf', submit = 'Send via email', intro } = {}) {
  const cfg = FORMS[purpose];
  const live = Boolean(cfg?.endpoint);
  const campusOpts = [
    ['', 'Select a campus'],
    ['rockridge', 'Rockridge Campus'],
    ['oak-grove', 'Oak Grove Campus'],
    ['unsure', 'Not sure yet'],
  ]
    .map(([v, l]) => `<option value="${v}"${v === defaultCampus ? ' selected' : ''}>${l}</option>`)
    .join('');
  const mail = JSON.stringify({ rockridge: CAMPUSES.rockridge.email, 'oak-grove': CAMPUSES['oak-grove'].email, unsure: CAMPUSES.rockridge.email });
  return `<form class="form" data-form="${purpose}" ${live ? `action="${esc(cfg.endpoint)}" method="post"` : `data-mailto='${mail}' novalidate`}>
${intro ? `<p class="form__intro">${intro}</p>` : ''}
<div class="form__grid">
<div class="field"><label for="${idp}-name">Parent name</label><input id="${idp}-name" name="name" type="text" autocomplete="name" required></div>
<div class="field"><label for="${idp}-email">Email</label><input id="${idp}-email" name="email" type="email" autocomplete="email" required></div>
<div class="field"><label for="${idp}-phone">Phone</label><input id="${idp}-phone" name="phone" type="tel" autocomplete="tel"></div>
<div class="field"><label for="${idp}-campus">Campus of interest</label><select id="${idp}-campus" name="campus" required>${campusOpts}</select></div>
<div class="field field--full"><label for="${idp}-age">Child&rsquo;s age</label><input id="${idp}-age" name="age" type="text" placeholder="For example, 2 years 4 months"></div>
<div class="field field--full"><label for="${idp}-msg">Message</label><textarea id="${idp}-msg" name="message" rows="5"></textarea></div>
</div>
<div class="form__foot"><button class="btn btn--primary" type="submit">${submit}</button>${live ? '' : '<p class="form__note" data-form-note>This opens your email app with your message ready to send. Prefer to talk? Call the campus directly.</p>'}</div>
<p class="form__status" role="status" aria-live="polite" data-form-status></p>
</form>`;
}

// Upcoming approved events (renders nothing when none are current).
export function eventsStrip() {
  const ev = upcomingEvents();
  if (!ev.length) return '';
  return `<div class="events"><div class="wrap"><ul>${ev
    .map((e) => `<li><strong>${esc(e.title)}</strong> &middot; ${esc(CAMPUSES[e.campus].name)} &middot; ${new Date(e.start).toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short', timeZone: 'America/Los_Angeles' })}</li>`)
    .join('')}</ul></div></div>`;
}

// ── Extras used by program / campus / tuition pages ─────────────────────────
export const P = (...paras) => paras.map((t) => `<p>${t}</p>`).join('');

// Campus-specific facts box ("keep these specific to Oak Grove").
export function callout({ eyebrow: e, h2, body, ctas, tone = 'white', id }) {
  return section(
    `<div class="wrap"><div class="callout">${eyebrow(e)}<h2>${h2}</h2><div class="prose">${body}</div>${actions(ctas)}</div></div>`,
    { tone, id, cls: 'section--tight' }
  );
}

// Tuition table. Renders dollar amounts ONLY when the data is verified and has a school year
// (see TUITION in src/content/site.mjs). Otherwise render the schedule options without prices.
export function tuitionBlock(t, { requestHref, requestLabel }) {
  const fmt = (n) => '$' + n.toLocaleString('en-US');
  if (t.verified && t.schoolYear) {
    return `<p class="note">Published rates for the ${esc(t.schoolYear)} school year. Year-round program for children approximately 18 months through kindergarten.</p>
${t.groups
      .map(
        (g) => `<table class="price"><caption>${g.name} <span class="price__hours">${g.hours}</span></caption><thead><tr><th scope="col">Schedule</th><th scope="col">Annual</th><th scope="col">Monthly</th></tr></thead><tbody>${g.rows
          .map((r) => `<tr><th scope="row">${r.schedule}</th><td>${fmt(r.annual)}</td><td>${fmt(r.monthly)}</td></tr>`)
          .join('')}</tbody></table>`
      )
      .join('')}`;
  }
  return `<div class="sched">${t.groups
    .map(
      (g) => `<div class="sched__card"><h3>${g.name}</h3><p class="sched__hours">${g.hours}</p><p>Four or five days per week.</p></div>`
    )
    .join('')}</div>
<p class="note" style="margin-top:1.6rem">Current tuition amounts are shared by our admissions team so that you always receive up-to-date information.</p>
<div class="actions">${btn(requestHref, requestLabel, 'primary')}</div>`;
}

export const mailtoHref = (c, subject) => `mailto:${c.email}?subject=${encodeURIComponent(subject)}`;

export function compareTable(rows) {
  return `<div class="compare-wrap"><table class="compare"><thead><tr><td></td><th scope="col">Rockridge</th><th scope="col">Oak Grove</th></tr></thead><tbody>${rows
    .map(([k, a, b]) => `<tr><th scope="row">${k}</th><td>${a}</td><td>${b}</td></tr>`)
    .join('')}</tbody></table></div>`;
}
