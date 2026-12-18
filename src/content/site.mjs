// ─────────────────────────────────────────────────────────────────────────────
// Central content configuration.
// Anything time-sensitive or needing client confirmation lives HERE, not in the
// page copy: contacts, program ages, tuition, enrollment status, open houses,
// booking links. Pages read from this file; run `npm run build` after editing.
// ─────────────────────────────────────────────────────────────────────────────

// ── Which site is being built ───────────────────────────────────────────────
// This repository builds TWO separate websites from one codebase:
//   SITE_KEY=rockridge  → public/            (the Rockridge Montessori School site)
//   SITE_KEY=oak-grove  → sites/oak-grove/   (the Oak Grove Learning site)
// `npm run build` builds both. The two sites are fully independent: neither mentions or links to the other.
export const SITE_KEY = process.env.SITE_KEY === 'oak-grove' ? 'oak-grove' : 'rockridge';
export const bySite = (o) => o[SITE_KEY];

// Each site's own origin. CONFIRM before launch (see CLIENT-REVIEW): Oak Grove currently lives on a
// subdomain of rockridgemontessori.org; its staff email is on oakgrovelearning.com.
export const SITE_URLS = {
  rockridge: 'https://www.rockridgemontessori.org',
  'oak-grove': 'https://oakgrove.rockridgemontessori.org',
};

const SITE_BASE = {
  // PREVIEW SWITCH. While true: robots.txt disallows all, every page gets
  // <meta name="robots" content="noindex">, and vercel.json sends X-Robots-Tag.
  // Set to false (and rebuild) at launch.
  preview: true,
  established: 1986, // the school family (Oak Grove opened 2020)
  mission: 'To inspire joyful lifelong learning and nurture curiosity, creativity, and imagination.',
};
const SITE_SPECIFIC = {
  rockridge: {
    url: SITE_URLS.rockridge,
    name: 'Rockridge Montessori School',
    shortName: 'Rockridge Montessori',
    brand: 'Rockridge Montessori',
    titleBrand: 'Rockridge Montessori School',
    outDir: 'public',
  },
  'oak-grove': {
    url: SITE_URLS['oak-grove'],
    name: 'Oak Grove Learning',
    shortName: 'Oak Grove Learning',
    brand: 'Oak Grove Learning',
    titleBrand: 'Oak Grove Learning',
    descBrand: 'Oak Grove Learning',
    outDir: 'sites/oak-grove/public',
  },
};
export const SITE = { ...SITE_BASE, ...SITE_SPECIFIC[SITE_KEY] };

// ── Campuses ────────────────────────────────────────────────────────────────
// Rockridge is ONE campus group with three addresses. Oak Grove is the sister campus.
export const CAMPUSES = {
  rockridge: {
    key: 'rockridge',
    logo: 'rockridge-logo',
    logoAlt: 'Rockridge Montessori School, Oakland, California',
    name: 'Rockridge Campus',
    short: 'Rockridge',
    path: '/campuses/rockridge/',
    area: 'North Oakland',
    since: 1986,
    phone: '(510) 652-7021',
    tel: '+15106527021',
    email: 'admin@rockridgemontessori.org',
    addresses: ['5610 Broadway', '5616 Broadway', '5633 Manila Avenue'],
    cityLine: 'Oakland, CA 94618',
    mapQuery: '5610 Broadway, Oakland, CA 94618',
    hours: null, // not provided for Rockridge; do not invent
    // Tour booking. Rockridge's published sign-up is the GoHighLevel admission center.
    tour: {
      mode: 'link',
      url: 'https://go.rockridgemontessori.org/admission-center',
      label: 'Book a Rockridge Tour',
    },
  },
  'oak-grove': {
    key: 'oak-grove',
    logo: 'oak-grove-logo',
    logoAlt: 'Oak Grove Learning',
    name: 'Oak Grove Campus',
    short: 'Oak Grove',
    path: '/campuses/oak-grove/',
    area: 'Oak Knoll',
    since: 2020,
    phone: '(510) 430-1322',
    tel: '+15104301322',
    email: 'admin@oakgrovelearning.com',
    addresses: ['8115 Fontaine Avenue'],
    cityLine: 'Oakland, CA 94605',
    mapQuery: '8115 Fontaine Avenue, Oakland, CA 94605',
    hours: 'Monday–Friday, 7:00 AM–6:00 PM',
    directions: 'Just off the 580 Freeway at the Keller Avenue exit.', // published on Oak Grove's location page
    // Oak Grove's current site has no booking embed (tours are by phone/email).
    // When a campus-specific booking URL exists, set mode:'link' and url.
    tour: { mode: 'request', url: null, label: 'Request an Oak Grove Tour' },
  },
};
export const CAMPUS_LIST = [CAMPUSES.rockridge, CAMPUSES['oak-grove']];
// This site's own campus, and the sister campus (which lives on the other site).
export const ME = CAMPUSES[SITE_KEY];
export const OTHER = CAMPUSES[SITE_KEY === 'rockridge' ? 'oak-grove' : 'rockridge'];
export const isOwn = (c) => c.key === SITE_KEY;
// Absolute URL for a path on a campus's own site.
export const siteUrlFor = (campusKey, p = '/') => SITE_URLS[campusKey] + p;
// Link to a campus's page: internal for this site's campus, external for the sister campus.
export const campusHref = (c) => (isOwn(c) ? c.path : siteUrlFor(c.key, c.path));

export const mapsEmbed = (c) => `https://maps.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&z=15&output=embed`;
export const mapsLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
// Tours are booked on each campus's own site: the sister campus's tour link goes to that site.
export const tourHref = (campusKey) =>
  campusKey && campusKey !== SITE_KEY ? siteUrlFor(campusKey, '/schedule-a-tour/') : '/schedule-a-tour/';

// ── Programs ────────────────────────────────────────────────────────────────
export const PROGRAMS_ALL = {
  infant: {
    path: '/programs/infant/',
    name: 'Infant Program',
    ages: 'Approximately 12–24 months · Rockridge campus only',
    agesShort: '12–24 months',
    badge: 'Rockridge · 12–24 months',
    summary:
      'A calm, loving first Montessori environment where our youngest children build trust, movement, language, and early independence alongside caring teachers.',
    cta: 'Explore Infant Program',
    photo: 'toddler-sunlit',
  },
  toddler: {
    path: '/programs/toddler/',
    name: 'Toddler Program',
    ages: 'Approximately 18–36 months · Oak Grove campus only',
    agesShort: '18–36 months',
    badge: 'Oak Grove · 18–36 months',
    summary:
      'A nurturing introduction to Montessori where young children develop independence, language, coordination, and confidence through meaningful everyday experiences.',
    cta: 'Explore Toddler Program',
    photo: 'toddler-stack',
  },
  preschool: {
    path: '/programs/preschool/',
    name: 'Preschool & Primary',
    ages: 'Approximately 2–5 years',
    agesShort: '2–5 years',
    badge: 'Approx. 2–5 years',
    summary:
      'A vibrant mixed-age learning community where children explore language, mathematics, sensorial materials, practical life, culture, and creativity at their own pace.',
    cta: 'Explore Preschool',
    photo: 'craft-table',
  },
  kindergarten: {
    path: '/programs/kindergarten/',
    name: 'Transitional Kindergarten & Kindergarten',
    ages: null,
    agesShort: null,
    badge: 'The kindergarten years',
    summary:
      'An enriching continuation of the Montessori journey, helping children deepen academic understanding, strengthen leadership skills, and prepare confidently for their next educational chapter.',
    cta: 'Explore Kindergarten',
    photo: 'writing-class',
  },
};

// Only the programs this campus offers (Infant: Rockridge only; Toddler: Oak Grove only).
const PROGRAM_KEYS = {
  rockridge: ['infant', 'preschool', 'kindergarten'],
  'oak-grove': ['toddler', 'preschool', 'kindergarten'],
};
export const PROGRAM_LIST = PROGRAM_KEYS[SITE_KEY];
export const PROGRAMS = Object.fromEntries(PROGRAM_LIST.map((k) => [k, PROGRAMS_ALL[k]]));

// ── Oak Grove program facts (published on oakgrove.rockridgemontessori.org; checked 2026-11-13) ──
// Keep these specific to Oak Grove. Re-confirm before launch.
// Oak Grove founders (client-supplied; confirm titles and spelling before launch).
export const OAK_GROVE_FOUNDERS = [
  { name: 'Paul O’Valle', title: 'Sponsor and Co-Founder' },
  { name: 'Diana O’Valle', title: 'Co-Founder and Owner' },
  { name: 'Michael O’Valle', title: 'Co-Founder' },
];
export const OAK_GROVE_FACTS = {
  toddlerAges: 'approximately 18–36 months',
  // Infant program is Rockridge-only (not Oak Grove). Kept here so the age range has one source.

  toddlerMaxClass: 11,
  toddlerRatio: '1:6',
  preschoolAges: '2–5',
  preschoolClassrooms: 'three',
  spanish: 'Weekly Spanish classes are included for all enrolled children.',
  hours: 'Monday–Friday, 7:00 AM–6:00 PM',
  schedules: [
    { name: 'Extended Day', hours: '8:45 AM–4:00 PM', days: '3, 4, or 5 days per week' },
    { name: 'Full Day', hours: '7:00 AM–6:00 PM', days: '3, 4, or 5 days per week' },
  ],
  financialAssistance:
    'Oak Grove accepts families on subsidy programs, including CAPP, CalWORKs Stages 1–3, the Bridge Program, and MCCYN, as well as families working with BANANAS, 4Cs, and Hively.',
};

// ── Tuition ─────────────────────────────────────────────────────────────────
// CLIENT DECISION: tuition is NOT published anywhere on this site. No amounts are stored in
// this repository either. Families request the tuition guide for their campus through the form
// on /tuition/ (it routes by campus). Every "tuition" button on the site points there.
export const TUITION_GUIDE = {
  label: 'Request the Tuition Guide',
  href: (campusKey) => `/tuition/${campusKey ? `?campus=${campusKey}` : ''}#request-guide`,
};

// ── Enrollment & events (time-sensitive) ────────────────────────────────────
export const ENROLLMENT = {
  // Do not say "Now Enrolling" anywhere unless current availability is verified.
  verifiedCurrent: false,
  showNowEnrolling: false,
};
// Add approved events here. They render only while `end` is in the future AND approved is true.
// { campus: 'oak-grove', title: 'Open House', start: '2026-12-05T09:30:00-08:00', end: '2026-12-05T11:00:00-08:00', approved: true }
export const OPEN_HOUSES = [];
export const upcomingEvents = (now = new Date()) =>
  OPEN_HOUSES.filter((e) => e.approved && new Date(e.end) > now);

// ── Forms ───────────────────────────────────────────────────────────────────
// Until a real endpoint is set, the form composes an email to the chosen campus
// (opens the visitor's email app). Nothing pretends to be submitted.
export const FORMS = {
  contact: { endpoint: null },
  tour: { endpoint: null },
  tuition: { endpoint: null },
};

// ── Navigation ──────────────────────────────────────────────────────────────
const PROGRAM_NAV = {
  infant: { label: 'Infant (12–24 months)', href: '/programs/infant/' },
  toddler: { label: 'Toddler (18–36 months)', href: '/programs/toddler/' },
  preschool: { label: 'Preschool / Primary', href: '/programs/preschool/' },
  kindergarten: { label: 'Transitional Kindergarten & Kindergarten', href: '/programs/kindergarten/' },
};
export const NAV = [
  { label: 'About', href: '/about/' },
  { label: 'Our Programs', href: '/programs/', children: PROGRAM_LIST.map((k) => PROGRAM_NAV[k]) },
  { label: 'Montessori Education', href: '/montessori-method/', children: [
    { label: 'Montessori Method', href: '/montessori-method/' },
  ] },
  { label: 'Curriculum', href: '/curriculum/', children: [
    { label: 'Curriculum Overview', href: '/curriculum/' },
    { label: 'Practical Life', href: '/curriculum/practical-life/' },
    { label: 'Sensorial Education', href: '/curriculum/sensorial/' },
    { label: 'Language Arts', href: '/curriculum/language-arts/' },
    { label: 'Mathematics', href: '/curriculum/mathematics/' },
    { label: 'Geography', href: '/curriculum/geography/' },
    { label: 'History', href: '/curriculum/history/' },
    { label: 'Science', href: '/curriculum/science/' },
  ] },
  { label: 'Admissions', href: '/admissions/', children: [
    { label: 'Admissions Overview', href: '/admissions/' },
    { label: 'How to Apply', href: '/admissions/how-to-apply/' },
    { label: 'Tuition', href: '/tuition/' },
    { label: 'Schedule a Tour', href: '/schedule-a-tour/' },
  ] },
  { label: 'Contact', href: '/contact/' },
];

// ── Redirects (written into each site's vercel.json by the build) ───────────
// Rockridge site: old www (WordPress) paths → new pages.
export const MAIN_REDIRECTS = [
  ['/how-to-apply', '/admissions/how-to-apply/'],
  ['/tuition-2', '/tuition/'],
  // Old WordPress curriculum pages → new curriculum pages
  ['/practical-life', '/curriculum/practical-life/'],
  ['/sensorial-education-2', '/curriculum/sensorial/'],
  ['/language-arts-2', '/curriculum/language-arts/'],
  ['/montessori-mathematics', '/curriculum/mathematics/'],
  ['/geography-curriculum-at-newgate-montessori-school', '/curriculum/geography/'],
  ['/montessori-history-curriculum', '/curriculum/history/'],
  ['/science-2-2', '/curriculum/science/'],
];
// Oak Grove site: old oakgrove.rockridgemontessori.org paths → new pages (same host, now its own site).
export const OAK_GROVE_REDIRECTS = [
  ['/about-our-school', '/campuses/oak-grove/'],
  ['/toddler', '/programs/toddler/'],
  ['/preschool', '/programs/preschool/'],
  ['/transitional-kindergarten-kindergarten', '/programs/kindergarten/'],
  ['/practical-life', '/curriculum/practical-life/'],
  ['/language-arts-and-reading', '/curriculum/language-arts/'],
  ['/enrollment', '/admissions/'],
  ['/location', '/campuses/oak-grove/'],
];
// Routes that only ever existed on the earlier combined preview build (non-permanent).
export const PREVIEW_ERA_REDIRECTS = {
  rockridge: [
    ['/campuses', '/'],
    ['/manila-ave/:path*', '/campuses/rockridge/'],
    ['/tuition-and-aid/:path*', '/tuition/'],
  ],
  'oak-grove': [
    ['/campuses', '/'],
    ['/oak-grove/:path*', '/campuses/oak-grove/'],
    ['/tuition-and-aid/:path*', '/tuition/'],
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// Client review checklist. Every item here appears in docs/CLIENT-REVIEW.md.
// status: 'confirm' = needs the client; 'verified' = checked against a source site on 2026-11-13.
// ─────────────────────────────────────────────────────────────────────────────
export const REVIEW = [
  { sev: 'med', area: 'Oak Grove', item: 'Subsidies named on the Tuition page and FAQ: CAPP, CalWORKs Stages 1–3, the Bridge Program, MCCYN, plus BANANAS, 4Cs and Hively. Confirm the list and wording with leadership (OAK_GROVE_FACTS.financialAssistance). Scholarship language was removed per the packet review.', status: 'confirm' },
  { sev: 'med', area: 'Oak Grove', item: 'Schedules: Extended Day and Full Day are listed as 3, 4, or 5 days per week (per the rate sheet and enrollment agreement). Confirm.', status: 'confirm' },
  { sev: 'med', area: 'Oak Grove', item: 'Founders listed on the Oak Grove About page and in search data: Paul O’Valle (Sponsor and Co-Founder), Diana O’Valle (Co-Founder and Owner), Michael O’Valle (Co-Founder). Oak Grove founding year is 2020. Confirm names, titles and year (OAK_GROVE_FOUNDERS in site.mjs).', status: 'confirm' },
  { sev: 'high', area: 'Two sites', item: 'Rockridge and Oak Grove are built as two fully independent websites (separate owners, no banner, menu item, home-page section or links referring to the other campus). They share one codebase (SITE_KEY). Rockridge deploys from the repo root; Oak Grove from sites/oak-grove. Do not re-add cross-site references without the client asking.', status: 'confirm' },
  { sev: 'high', area: 'Ages', item: 'Published ages: Rockridge serves about 12 months through kindergarten, with an Infant program (about 12–24 months). Oak Grove serves about 18 months through kindergarten, with a Toddler program (about 18–36 months). Confirm exact cutoffs, and the Rockridge Transitional Kindergarten/Kindergarten offering (old site says Primary ages 2–5, early childhood 3–6).', status: 'confirm' },
  { sev: 'high', area: 'Domains', item: 'Rockridge is assumed to live at https://www.rockridgemontessori.org and Oak Grove at https://oakgrove.rockridgemontessori.org (SITE_URLS in site.mjs; used for canonical URLs and the sitemap). Confirm both, plus the email domains (Oak Grove uses oakgrovelearning.com).', status: 'confirm' },
  { sev: 'med', area: 'Rockridge details', item: 'Rockridge hours, schedules, class sizes, and which of the three addresses (5610 Broadway, 5616 Broadway, 5633 Manila) runs which program were not provided. None are shown. The infant page copy is generic and uses stock photos.', status: 'confirm' },
  { sev: 'med', area: 'Oak Grove', item: 'Oak Grove\'s old homepage says "infants to kindergarteners" / "Infant / Toddler Program", which conflicts with Infant being Rockridge only. The new site says toddlers from about 18 months. Confirm the old wording was outdated.', status: 'confirm' },
  { sev: 'high', area: 'Enrollment', item: 'The current Rockridge site says Rockridge is full with a waiting list for ages 2–6 for 2026–27 and is building an infant/toddler cohort for children turning 16–18 months by January 2027. The new copy makes NO availability claims. Decide how to present waitlist/availability (and whether the Rockridge "Schedule a Tour" CTA should become "Join the Waitlist").', status: 'confirm' },
  { sev: 'high', area: 'Tuition', item: 'By client decision, NO tuition amounts appear anywhere on the site. Families request the tuition guide from the form on /tuition/ (it routes to the chosen campus). Confirm who sends the guide for each campus and the expected turnaround, and send the school\'s tuition-request form URL or GoHighLevel embed if one exists (FORMS.tuition in site.mjs).', status: 'confirm' },
  { sev: 'med', area: 'Tuition', item: 'Oak Grove\'s current website publishes its tuition rates. At launch, oakgrove.rockridgemontessori.org/tuition/ redirects to the new tuition page (no rates), so those public rates will disappear. Confirm that is intended. (The old rates also remain in this repository\'s git history from an earlier commit.)', status: 'confirm' },
  { sev: 'high', area: 'Booking', item: 'Rockridge tours link to https://go.rockridgemontessori.org/admission-center (the "Schedule a Visit" link on the current Rockridge admissions page). Oak Grove has no booking calendar on its current site, so the Oak Grove tour page offers call/email and a request form. Send a campus-specific booking URL or GoHighLevel embed for Oak Grove (and confirm the admission center is Rockridge-only) so it can be wired in (CAMPUSES.*.tour in site.mjs).', status: 'confirm' },
  { sev: 'high', area: 'Forms', item: 'No form endpoint is connected. The contact and tour-request forms compose an email to the selected campus (opens the visitor\'s email app); they do not submit anything. Provide GoHighLevel form embeds or endpoints (FORMS in site.mjs).', status: 'confirm' },
  { sev: 'high', area: 'Legal', item: 'There is no privacy policy page. The old one was WordPress boilerplate and has not been replaced. Add one before launch, especially once the forms collect data.', status: 'confirm' },
  { sev: 'med', area: 'Photography', item: 'All photographs are licensed stock stand-ins (Unsplash License) showing generic children and Montessori-style materials, NOT the school\'s students or classrooms. Replace with real photography; credits are in docs/PHOTO-CREDITS.md. Campus pages especially need real exterior/classroom photos.', status: 'confirm' },
  { sev: 'med', area: 'Oak Grove', item: 'Weekly Spanish classes appear on the Oak Grove homepage ("included for all children enrolled") but not on its preschool, TK/K or about pages. Published on the new site as stated; confirm still offered.', status: 'verified' },
  { sev: 'med', area: 'Oak Grove', item: 'Toddler details published on the Oak Grove toddler page: ages 18–36 months, maximum class size 11, teacher ratio 1:6. Preschool: ages 2–5, three mixed-age classrooms, Montessori-trained lead teachers. Shown only on the Oak Grove-specific sections. Re-confirm before launch.', status: 'verified' },
  { sev: 'med', area: 'Oak Grove', item: '"Oak Knoll neighborhood" and "just off the 580 Freeway at the Keller Avenue exit" come from the Oak Grove location page.', status: 'verified' },
  { sev: 'med', area: 'Programs', item: 'Client direction: the Infant program is Rockridge only (approximately 12–24 months) and the Toddler program is Oak Grove only (approximately 18–36 months). The site now says so everywhere and no longer uses "12–36 months". The Infant page copy is general Montessori language with no class size, ratio, or schedule; supply those (and confirm which Rockridge address hosts the infant classroom) before launch. Previously the old Rockridge site called this program Toddler/Nido and admissions said "up to 3 years"; confirm the new naming.', status: 'confirm' },
  { sev: 'med', area: 'Programs', item: 'Preschool/Primary (ages 2–5) and Transitional Kindergarten/Kindergarten are shown at both campuses. Confirm that each runs at the Rockridge campus and where.', status: 'confirm' },
  { sev: 'med', area: 'Enrollment', item: 'Oak Grove\'s site advertises "Open Enrollment … year-round based on availability" and "Now Enrolling". Not used anywhere on the new site until availability is verified (ENROLLMENT in site.mjs).', status: 'confirm' },
  { sev: 'med', area: 'Events', item: 'The current Rockridge site announces an Open House on Saturday, November 14 at 9:30 AM at the Oak Grove location; Oak Grove\'s site lists October 3 and 10 (expired). None are on the new site. Add approved events to OPEN_HOUSES in site.mjs; they hide themselves after they end.', status: 'confirm' },
  { sev: 'med', area: 'Domain', item: 'Canonical URLs use https://www.rockridgemontessori.org (as in the brief). Confirm www vs apex before launch (SITE.url).', status: 'confirm' },
  { sev: 'med', area: 'Redirects', item: 'Old Oak Grove subdomain and old www URLs are mapped in vercel.json for the pages listed in the brief only. Export the full old URL list (Oak Grove has ~23 pages plus neighborhood SEO pages) and map the rest before pointing DNS.', status: 'confirm' },
  { sev: 'low', area: 'Admissions', item: 'Process steps are written generically to cover both campuses. Rockridge\'s published process: tour, registration form, shadow visit (about 30 minutes for toddlers; typically one morning for ages 3–6, with a developmental screening that may be requested), committee decision, enrollment packet and deposit. Oak Grove\'s: virtual tour, tour (starts with an adult-only class observation of 30–40 minutes), registration form. Confirm whether to publish campus-specific steps.', status: 'confirm' },
  { sev: 'low', area: 'Content', item: 'FAQ answers only restate approved copy and published facts. Ask the client for additional real questions (hours, calendar, meals, drop-off) and answers.', status: 'confirm' },
  { sev: 'low', area: 'Content', item: 'Oak Grove\'s site states breakfast, lunch and snacks are served daily and that cooking and specialized art happen a few times each week (TK/K). Not in the brief, so not published. Add if the client wants them.', status: 'confirm' },
  { sev: 'med', area: 'Logos', item: 'Both logos are used exactly as supplied. The Rockridge logo arrived as a 1920px JPEG on white and was converted to a transparent version; the Oak Grove logo is only 512px, so it can look soft when shown large on high-density screens. Ask the client for vector originals (SVG, PDF, or AI) of both logos and drop them into src/logos/.', status: 'confirm' },
  { sev: 'low', area: 'Rockridge hours', item: 'No Rockridge hours were provided. None are shown.', status: 'confirm' },
  { sev: 'low', area: 'Launch', item: 'Preview mode is ON (search engines blocked). Set SITE.preview = false and rebuild at launch.', status: 'confirm' },
];
