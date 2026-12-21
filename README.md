# Kempelin website

One-page site for Kempelin (Seoul-based U.S. commerce operations team for Korean brands).
Plain HTML, CSS and JavaScript (ES modules). No build step, no framework, no forms. Cookie consent (`js/consent.js`, `css/consent.css`) gates Google Analytics 4 (`js/analytics.js`) and the Meta Pixel (`js/metapixel.js`); both run on the live domain only and only after opt-in. See "Cookie consent" below.
Specification: the Website PRD (Draft 1, 17 Nov 2026).

## Structure

```
index.html                 English page: six sections + dialogs (simulations)
ko/index.html              Korean page (same markup, Korean text, paths start with ../)
solutions/amazon/, privacy/, terms/, security/, support/
                           document pages (English); Korean copies in ko/<same names>/
css/
  tokens.css               colours, fonts, spacing, easing (change the look here)
  base.css                 reset, header/nav, intro, cursor, reveal, skip link, 404
  sections.css             hero, idea, services (pinned), explore, work, contact
  simulations.css          overlays: amazon, instagram, tiktok, funding
  pages.css                document pages (Amazon software, privacy, terms, security, support)
js/
  boot.js                  runs first in <head>: js class, scroll reset, intro state
  main.js                  entry point, imports the modules below
  util.js                  shared helpers
  nav.js                   anchor scrolling, section state, nav highlight
  poses.js                 flight path of the swift (one pose per section)
  bird.js                  the swift (Three.js) with flat SVG fallback
  intro.js                 opening animation
  services.js              pinned, scroll-driven service cards
  simulations.js           overlays, hash routing, amazon calculator, funding finder
  dialog.js                focus trap and inert background for overlays
  contact.js, phone.js     phone/email assembled from parts, reveal button
  reveal.js, cursor.js, pictures.js
  doc.js                   document pages only: assembles the email address in the browser
content/
  strings.js               picks the language from <html lang>
  strings.en.js, strings.ko.js   all text that scripts insert (hints, calculator, funding programmes)
  contact.js               phone and email in pieces (PLACEHOLDER values)
assets/img, assets/video   pictures and clips (work-* are placeholders)
assets/icons, assets/og    app icons and the share image (placeholder design)
favicon.svg, favicon.ico, site.webmanifest
sitemap.xml, robots.txt, 404.html
vercel.json                security headers (CSP), caching, www redirect
scripts/fetch-vendor.sh
```

## Document pages

`/solutions/amazon`, `/privacy`, `/terms`, `/security`, `/support` and their Korean copies under `/ko/` are plain static HTML (one `index.html` per folder; `cleanUrls` in `vercel.json` serves them without the file name). They share the header, footer and styles; each has a Korean twin, so **change both**. Comments marked `CONFIRM` in the HTML are statements that must be checked against reality before launch; remove the comments once checked.

Visible page copy lives in `index.html` as real HTML text (needed for search engines and visitors without JavaScript).
Text inserted by scripts lives in `content/`.

## Two languages

English is `/`, Korean is `/ko/` (separate pages with `hreflang`, as in PRD 9). The switch EN / 한국어 sits top right. There is no build step, so **every change to `index.html` must be made in `ko/index.html` too** (same structure, only text and the `../` paths differ), and changes to `content/strings.en.js` in `strings.ko.js`. The Korean text is a first draft and has to be checked by a native speaker (company name and address in Korean, legal wording of the privacy notice, programme names).

## Run locally

```
python3 -m http.server 8000
```

Open http://localhost:8000. ES modules need a server; opening index.html from disk does not work.

## Deep links

`#hero #idea #services #explore #work #contact`, simulations `#sim-amazon #sim-instagram #sim-tiktok #sim-funding`. Escape closes an overlay. The privacy notice is its own page, `/privacy`.

## Before going live

1. ~~Self-host Three.js~~ Done (Dec 2026): `vendor/three.min.js` (three r128, from the official npm package), fallback removed, cdnjs removed from the CSP in `vercel.json`.
2. Fonts: Familjen Grotesk (400/500/700) and IBM Plex Mono Light (stand-in for ABC Gaisyr Mono) are self-hosted in `assets/fonts/` (Latin subset woff2, SIL OFL, licence files included) and declared in `css/fonts-latin.css`; Korean text uses Wanted Sans (`css/fonts-ko.css`). No request goes to Google Fonts. The CSP allows only `'self'` for fonts and styles. When ABC Gaisyr Mono is licensed, add its woff2 and change the declaration.
3. Domain: `https://kempelin.com` is a placeholder in `index.html` and `ko/index.html` (canonical, hreflang, Open Graph, JSON-LD), `sitemap.xml`, `robots.txt` and the www redirect in `vercel.json`. Replace everywhere once the domain is final.
4. Contact data: `content/contact.js` holds the business phone and the email. The address is in `index.html` (footer and privacy notice).
5. Document pages (`/privacy`, `/terms`, `/security`, `/solutions/amazon`, `/support`): the privacy notice and terms must be reviewed by a lawyer (operator, data protection officer, hosting regions, retention, Korean PIPA), and every `CONFIRM` comment checked (see Document pages).
6. Share image `assets/og/share.png` (1200×630): Mist background, swallow mark and the wordmark in Familjen Grotesk, no slogan, so it fits both languages and survives headline changes. Check previews in LinkedIn, iMessage and KakaoTalk after changing it (these services cache old images; use their debugger/refresh tools).
7. Replace the placeholder pictures `assets/img/work-*.jpg` and their alt texts with Kempelin's own work.
8. Test the 3D swift on real phones; run Lighthouse, axe, a keyboard pass and VoiceOver (PRD 13).

## Cookie consent
- Three groups: Necessary (only remembers the choice in `localStorage` key `kempelin-consent`, no cookie), Analytics (Google Analytics 4, `js/analytics.js`), Advertising (Meta Pixel `1167682269497236`, `js/metapixel.js`).
- Opt-in for every visitor: analytics and advertising scripts are not requested until the visitor agrees. "Reject all" and "Accept all" are equally prominent; "Settings" has one switch per group. The choice is asked again after 12 months.
- Do Not Track / Global Privacy Control counts as "no": no banner, nothing loads.
- Footer link "Cookie settings" / "쿠키 설정" (added by `js/consent.js` to the footer of every page) re-opens the settings. Withdrawing sets `ga-disable-G-302JM8HZZN`, tells Meta `consent revoke` and deletes `_ga*`, `_fbp`, `_fbc`.
- The Pixel sends `PageView` only; automatic event detection is off (`autoConfig` false) and hash changes do not create PageViews. Keep "Automatic advanced matching" off in Meta Events Manager. No `<noscript>` image pixel (it would track without consent).
- CSP (`vercel.json`) allows `connect.facebook.net` (script, connect) and `www.facebook.com` (img, connect). Script order on every page: `consent.js`, `analytics.js`, `metapixel.js` (all `defer`).
- New tracking tools must be added behind `window.kempelinConsent.on(...)` and listed in the privacy notices (EN/KO).

## Security

`vercel.json` sets a strict Content-Security-Policy (`default-src 'self'`, no inline scripts or styles), HSTS, nosniff, Referrer-Policy, Permissions-Policy and `frame-ancestors 'none'`. Do not add inline `<script>` or `style=""` attributes; put code in `js/` and styles in `css/`. The one temporary allowance (Google Fonts) is listed in the steps above. It also sets the cache times: fonts one year, pictures, videos, icons and share images one day (they keep their file names when replaced).

## Responsive behaviour

- Side padding is fluid (`--pad`, `--padr`): 20 px on phones, up to 128 px on wide windows.
- The swift reads the window aspect ratio: landscape (>= 1.05) uses the `L` poses, portrait the `M` poses (see `js/poses.js`).
- On the contact section the swift grows in smaller windows; on phones it keeps nearly the hero size and sits above the text.
- Services: one pinned row of four cards on wide windows (>= 900 px), one service at a time below that.

## Deploy

Static site. On Vercel: import the repository, framework preset "Other", no build command, output directory = root.
