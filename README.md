# Rockridge Montessori website

Plain static HTML and one CSS file. No framework, no build step, no JavaScript. Deploys to Vercel as-is.

```
public/                     the site (Vercel serves this folder)
  index.html                brand hub (campus chooser)
  about/ montessori-method/ tuition-and-aid/ events/ blog/ contact/ quiz/ privacy/
  manila-ave/               campus home, programs/, schedule-a-tour/, location/, faq/
  oak-grove/                same structure, same templates
  assets/css/styles.css     all styling; design tokens at the top (:root)
  assets/img/               logo, favicon, photos
  sitemap.xml  robots.txt
vercel.json                 output folder, clean URLs, redirects, headers
```

## Run locally

    npx serve public          # or: cd public && python3 -m http.server 8000

## Deploy

1. Push this repo to GitHub.
2. Vercel > Add New Project > import it. Framework preset: **Other**. Leave the build command empty. (`vercel.json` already sets the output folder to `public`.)
3. Add the domain `rockridgemontessori.org` to the project. Set `www` to redirect to the apex.
4. Add `oakgrove.rockridgemontessori.org` to the **same** project. The redirect in `vercel.json` then sends every old Oak Grove URL to `/oak-grove/...` with a 301.
5. Leave `go.rockridgemontessori.org` (GoHighLevel) alone.
6. Submit `https://rockridgemontessori.org/sitemap.xml` in Google Search Console.

### Redirects: before launch
The catch-all sends `oakgrove.rockridgemontessori.org/<path>` to `/oak-grove/<path>`. That only works where a page with the same name exists. Export the old subdomain's URL list and map any that differ (for example old program page names) by adding entries **above** the catch-all in `vercel.json`. Check every old URL after deploy.

## Where to paste copy

Every page is a plain HTML file. Search for these markers:

- `PASTE COPY HERE` comments mark where body copy goes.
- Yellow `[BRACKETED]` text (class `todo` or `todo-block`) is placeholder copy. Replace it and delete the class.
- Find every remaining placeholder: `grep -rn "todo" public`

Each page also needs a final `<title>` and `<meta name="description">` (150 to 160 characters). Titles are set; descriptions are placeholders.

## Swap images

Every photo is the same Unsplash placeholder (`lj5ALRcon4g`). Each slot has a `SWAP IMAGE` comment.

1. Export photos at 1600px wide (webp or jpg) into `public/assets/img/`.
2. Replace the `src`/`srcset` on the `<img>`. Keep the `width`/`height` attributes and write real `alt` text.
3. Delete the `pos-a` / `pos-b` classes (placeholder crops only).

Aspect ratios are enforced by CSS, so any photo is cropped to fit: hero 4:5 desktop and 16:11 mobile, section and card images 16:10.

## Brand rules built in

- Accent `#03045E`; background `#fbfaf6`; tint `#f4ede1`; border `#e9e3d6`; text `#1d1d1d`. Edit once in `:root`.
- Georgia for headings, Montserrat for body. Confirm against the parent brand guidelines.
- Both campuses use identical templates and identical fact fields. Keep it that way.
- No tuition amounts anywhere. Tuition requests go through `/tuition-and-aid/`, and the form routes by campus.
- Never put a side-by-side campus comparison in navigation, footer, blog or quiz results.

## Adding a page

Copy any `public/<page>/index.html` to a new folder, edit the `<title>`, description, canonical URL, H1 and body, add it to `sitemap.xml`. Components available: hero, `.split`, `.strip` (3-up), `.cards` (3-up), `.quotes`, `.band`, `.cta`, `.steps`, `.faq` (native `<details>`), `.form-embed`.

## Launch checklist

- **Remove preview mode (search engines are blocked right now).** Replace `public/robots.txt` with the launch version in its comments, and delete the `X-Robots-Tag` header from `vercel.json`. If you skip this, the live site will not appear in Google.
- Header and footer (and campus sub-nav) are repeated in each file. Change the nav in all files at once (find and replace).
- Manila Ave: street number, phone, email, hours, license number, neighborhood, ages. Then uncomment its structured data in `manila-ave/index.html`.
- Logo: replace the text wordmark in the header and add `assets/img/og.jpg` for link previews.
- GoHighLevel forms: paste embeds into `tuition-and-aid`, both `schedule-a-tour` pages, and `contact`. Do not use `loading="lazy"` on GHL iframes.
- `/quiz/`: drop the quiz HTML in. Results link to both campuses at the CTA level only.
- Replace the privacy policy (the old one is WordPress boilerplate).
