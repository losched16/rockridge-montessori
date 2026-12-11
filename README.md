# Rockridge Montessori School website

Static websites for Rockridge Montessori School's two Oakland campuses. **Rockridge** and **Oak Grove** are two
separate sites built from one codebase; each links to the other and says there are two campuses.
No framework and no runtime dependencies. HTML is **generated** from `src/` into `public/` by a small Node script, and
`public/` is committed, so Vercel serves it as-is (no build step on the host).

```
src/
  content/site.mjs        CENTRAL CONFIG: contacts, addresses, nav, program ages, tuition (gated),
                          enrollment status, open houses, booking links, form endpoints, redirects,
                          and the client-review checklist
  content/photos.json     photo manifest (alt text, focal points, sources)
  components.mjs          SiteHeader/Footer, heroes, ImageText, Features, ProgramCards, CampusPanels,
                          FAQ, Timeline, TuitionBlock, TourCTA, ContactForm, Gallery, ...
  pages/*.mjs             the 23 pages (copy lives here)
  build.mjs               generator; also writes sitemap.xml, robots.txt, vercel.json, 404.html, docs/
  check.mjs               QA checker (links, anchors, images, alt text, headings, meta, JSON-LD, hygiene)
public/                   generated site + hand-written assets/css/styles.css and assets/js/site.js
src/logos/                client-supplied logo originals (Rockridge JPEG, Oak Grove WebP)
scripts/                  build-images.py (photos), build-logos.py (logos + favicons), serve.mjs (local server)
docs/                     CLIENT-REVIEW.md (generated checklist), PHOTO-CREDITS.md
vercel.json               GENERATED (output folder, clean URLs, redirects, headers)
```

## Two sites

`SITE_KEY` selects the site (`rockridge` default, `oak-grove`). `npm run build` builds both.

| Site | Output | Vercel |
|---|---|---|
| Rockridge | `public/` + root `vercel.json` | existing project, Root Directory = repo root |
| Oak Grove | `sites/oak-grove/public/` + `sites/oak-grove/vercel.json` | new project, Root Directory = `sites/oak-grove` |

Ages: Infant (about 12–24 months) is Rockridge only; Toddler (about 18–36 months) is Oak Grove only. Origins used for
cross-site links are `SITE_URLS` in `src/content/site.mjs`. `npm run serve:oak-grove` previews the Oak Grove site.

## Everyday commands

```bash
npm run build     # regenerate public/, sitemap, robots.txt, vercel.json, docs
npm run check     # QA the built site (fails on broken links, missing alt, bad headings/meta, etc.)
npm run verify    # build + check
npm run serve     # http://localhost:8000
npm run images    # re-download/resize photos from src/content/photos.json (needs Pillow)
npm run logos     # rebuild transparent logos + favicons from src/logos/ (needs Pillow)
```

**Edit `src/`, not `public/*.html`.** Hand-edits to generated HTML are overwritten by the next build.
Edit `public/assets/css/styles.css` and `public/assets/js/site.js` directly (they are not generated; the build
adds a content hash to their URLs so browsers pick up changes despite long cache headers).

## Pages

`/` · `/about/` · `/montessori-method/` · `/programs/` (`toddler/`, `preschool/`, `kindergarten/`) ·
`/curriculum/` (`practical-life/`, `sensorial/`, `language-arts/`, `mathematics/`, `geography/`, `history/`, `science/`) · `/campuses/` (`rockridge/`, `oak-grove/`) ·
`/admissions/` (`how-to-apply/`) · `/tuition/` · `/schedule-a-tour/` · `/contact/`

## Time-sensitive content (all in `src/content/site.mjs`)

| Setting | What it does |
|---|---|
| `SITE.preview` | **Preview mode.** While `true`: robots.txt blocks all crawlers, every page has `noindex`, and `X-Robots-Tag` is sent. Set `false` and rebuild at launch. |
| `TUITION_GUIDE` | **Tuition is never published.** No amounts exist on the site or in this repo. Every tuition button goes to the request form on `/tuition/` (routes by campus). The checker fails the build if a dollar amount appears. |
| `ENROLLMENT` | `showNowEnrolling` stays `false` until availability is verified. |
| `OPEN_HOUSES` | Add approved events; they hide themselves when they end. Empty = nothing shown. |
| `CAMPUSES.*.tour` | Tour booking per campus. Rockridge links to its admission center; Oak Grove uses a request form until a campus-specific booking URL exists. Families are never sent to the other campus's system. |
| `FORMS` | `contact`, `tour`, `tuition`. Set an `endpoint` (e.g. a GoHighLevel form) to make a form really submit. With none set, the form composes an email to the chosen campus and says so; it does not pretend to submit. |
| `OAK_GROVE_FACTS` | Oak Grove-specific figures (toddler ratio, class size, Spanish, schedules). Shown only in Oak Grove sections. |

Everything that needs a client answer is listed in **`docs/CLIENT-REVIEW.md`** (generated from `REVIEW` in `site.mjs`).

## Photography

All photos are licensed stand-ins (Unsplash License) and are **not** the school's students or classrooms
(see `docs/PHOTO-CREDITS.md`). To swap in real photos: replace the files in `public/assets/img/photos/`
(keep the `name-480/800/1200/1800.webp` pattern), or point an entry in `src/content/photos.json` at a new source
and run `npm run images`. Update the `alt` text to describe the real photo. Every image has explicit
`width`/`height` and a focal point (`pos`) so crops stay controlled at every breakpoint.

## Logos

The two client-supplied logos live in `src/logos/` and are converted by `npm run logos` into transparent, responsive
WebP/PNG files in `public/assets/img/logos/` (plus favicons and the touch icon, drawn from the quail mark). They are
never recolored: the footer inverts them to white with CSS. Where each appears: the Rockridge lockup in the header,
footer and structured data; each campus's own logo on its campus page (hero badge), its campus panel, its tour
panel and its contact card. To update a logo, replace the file in `src/logos/` (keep the filename) and run `npm run logos && npm run build`.

## Design system

Defined as tokens at the top of `public/assets/css/styles.css`: navy `#03045E`; ivory `#FAF8F3`, cream `#F3EFE6`,
sand `#E9E2D6`, tint `#EFF0F8`; ink `#20242B`, body `#555B63`. Headings DM Serif Display, body DM Sans (Google Fonts).
Max content width 1240px. No competing accent colors.

## Deploying (Vercel)

1. Import the repo in Vercel, Framework Preset **Other**, leave the build command empty (`vercel.json` sets `public` as the output folder).
2. Deploys happen on pushes to the project's production branch. **Do not attach `rockridgemontessori.org` until the launch checklist below is done.**
3. `vercel.json` is generated: it maps old Oak Grove subdomain URLs and old www URLs to the new pages with 301s, and sets cache and security headers.

### Launch checklist

- [ ] Work through `docs/CLIENT-REVIEW.md`.
- [ ] Replace stand-in photos with real photography.
- [ ] Add a privacy policy page (forms collect personal data).
- [ ] Connect forms (`FORMS`) and an Oak Grove booking URL (`CAMPUSES['oak-grove'].tour`).
- [ ] Set `SITE.preview = false`, run `npm run verify`, commit, deploy.
- [ ] Export the old Oak Grove and www URL lists and extend the redirect map in `site.mjs`; then add the domains in Vercel (`oakgrove.rockridgemontessori.org` to the **same** project so its redirects apply) and check every old URL.
- [ ] Leave `go.rockridgemontessori.org` (GoHighLevel) alone.
- [ ] Submit `https://www.rockridgemontessori.org/sitemap.xml` in Google Search Console; update Google Business Profile links, ad destinations, GoHighLevel assets and email templates.

## Quality checks run on this build

`npm run check` (links, anchors, images, alt, headings, meta, JSON-LD, hygiene), axe-core (WCAG 2.1 A/AA and best-practice) on all 23 pages at 390px and 1440px, HTML validation, and responsive overflow checks at 390/768/1440px.
