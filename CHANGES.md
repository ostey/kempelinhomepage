# Changes

## 2026-12-21 (7)
- English start page, Contact: the button now reads "Inquiry" (was "Talk to us"). On hover it shows tech@kempelin.com instead of the phone number, and clicking it opens a new email (mailto link). The hint line under it was changed to match. The email address is put together in the browser (`js/contact.js`), as in the footer. The phone number is no longer shown on either language of the site.
- Korean start page, Contact: the "문의하기" button now connects to the Kakao Channel (https://pf.kakao.com/_xfFWDX/friend, new tab, `rel="noopener noreferrer"`). Same button and same hover effect as before, but the revealed text is "카카오톡으로 문의하기" instead of the phone number; the hint line under it was changed to match (`content/strings.ko.js`). The Korean page no longer shows the phone number; the English page is unchanged (phone reveal as before).
- `ko/index.html`: the button is now a real link (`<a>`); `js/phone.js` supports a link as the button (class `open` instead of `aria-expanded`, the browser handles the click); `js/contact.js` fills the phone number only when the label is empty; `css/sections.css` `a.reveal-btn` and `.reveal-btn.open`.
- It is only a link: nothing is loaded from Kakao and nothing is sent before it is clicked; no CSP change. Korean privacy notice has one sentence about it.
- Files: `ko/index.html`, `js/phone.js`, `js/contact.js`, `css/sections.css`, `content/strings.ko.js`, `ko/privacy/index.html`, `CHANGES.md`.

## 2026-12-21 (6)
- Cookie consent and Meta Pixel. New `js/consent.js` (banner, settings panel, choice stored in `localStorage`, asked again after 12 months) and `css/consent.css` (loaded only when the banner or settings are shown). Three groups: Necessary (no cookies), Analytics (Google Analytics 4), Advertising (Meta Pixel). Opt-in for every visitor; "Reject all" / "Accept all" / "Settings" (one switch per group); footer link "Cookie settings" / "쿠키 설정" re-opens it on every page, EN and KO. Do Not Track / Global Privacy Control = "no" (no banner, nothing loads).
- `js/analytics.js` now starts only after Analytics consent (same measurement ID, same privacy settings; Consent Mode default sets ad storage denied). Withdrawing sets the `ga-disable` flag and deletes `_ga*` cookies.
- New `js/metapixel.js`: Meta Pixel 1167682269497236 ("Kempelin Website"), loaded only after Advertising consent and only on kempelin.com. PageView only, automatic event detection off, no extra PageViews on hash changes, no `<noscript>` pixel. Withdrawing tells Meta `consent revoke` and deletes `_fbp` / `_fbc`.
- `vercel.json` CSP: added `connect.facebook.net` (script-src, connect-src) and `www.facebook.com` (img-src, connect-src).
- Privacy notices (EN/KO): new sections on cookies and your choice, Analytics, Advertising (Meta Pixel); recipients table now lists Meta; "Last updated" 21 December 2026; legal-review comments added (cross-border transfer, Meta entity).
- All 13 pages load `consent.js`, `analytics.js`, `metapixel.js` (in this order). Naver and Meta verification tags, SEO tags and the intro are unchanged. `sitemap.xml` lastmod of the privacy pages updated.
- To do by the owner: in Meta Events Manager turn "Automatic advanced matching" off and check Test events after the merge; legal review of the notices.
- Files: `js/consent.js`, `js/metapixel.js`, `js/analytics.js`, `css/consent.css`, 13 HTML pages, `vercel.json`, `privacy/index.html`, `ko/privacy/index.html`, `sitemap.xml`, `README.md`, `CHANGES.md`.

## 2026-12-21 (5)
- Added the Meta Business Portfolio domain verification meta tag (`facebook-domain-verification`) to the `<head>` of `index.html` and `ko/index.html`, right after the Naver tag. No other change: Naver tag, GA4, CSP and SEO settings untouched; Cloudflare DNS not changed.
- Files: `index.html`, `ko/index.html`, `CHANGES.md`.

## 2026-12-21 (4)
- New share image `assets/og/share.png` (1200×630): Mist background, swallow mark, "kempelin" wordmark in Familjen Grotesk and one small mono line. The old image carried the English slogan, which also showed on Korean links. Same file name and size.
- `og:image:alt` on both home pages updated to describe the new image (EN/KO).
- `README.md` note about the share image updated. Work photos `work-1~4.jpg` unchanged.
- Files: `assets/og/share.png`, `index.html`, `ko/index.html`, `README.md`, `CHANGES.md`.

## 2026-12-21 (3)
- `sitemap.xml`: added `lastmod` (date of the last change of each page) and `x-default` hreflang (English) to all 12 entries.
- `robots.txt`: removed the outdated "Placeholder domain" comment.
- Korean meta/og descriptions of `ko/terms` and `ko/support` made more informative (they were 36 and 50 characters).
- Files: `sitemap.xml`, `robots.txt`, `ko/terms/index.html`, `ko/support/index.html`, `CHANGES.md`.


## 2026-12-21 (2)
- Fonts are now self-hosted: Familjen Grotesk 400/500/700 and IBM Plex Mono 300 as Latin-subset woff2 in `assets/fonts/` (SIL OFL licence files included), declared in the new `css/fonts-latin.css`. Same fonts, same look. The Google Fonts links were removed from all 12 pages; the two home pages preload the bold logo font.
- `vercel.json` CSP: removed fonts.googleapis.com and fonts.gstatic.com (`style-src 'self'; font-src 'self'`).
- Privacy notices (EN/KO): removed the sentence that the visitor IP goes to Google for fonts; Google LLC row now lists only visitor statistics.
- Files: 12 HTML pages, `css/fonts-latin.css`, `assets/fonts/familjen-grotesk/`, `assets/fonts/ibm-plex-mono/`, `vercel.json`, `privacy/index.html`, `ko/privacy/index.html`, `README.md`, `CHANGES.md`.

## 2026-12-21
- Korean company name and structured data (SEO). Korean home: title, og:title and twitter:title now read "Kempelin(켐펠린) – …"; description (meta, og, twitter) now includes "켐펠린", "아마존" and "TikTok Shop"; footer company line is "주식회사 켐펠린".
- JSON-LD on both home pages rebuilt: Organization (`@id` `#org`, one canonical `url` https://kempelin.com/ in both languages, `legalName` 주식회사 켐펠린, `alternateName` Kempelin / 켐펠린 / 주식회사 켐펠린, logo, per-language description, address in the registered form, `areaServed`, `knowsAbout`) and one WebSite per language (`#site-en`, `#site-ko`, `inLanguage`, publisher = Organization). English visible text unchanged. Postal code 06193 added to the address. Telephone and e-mail are deliberately not in the structured data (the business number is not to be shown in search results).
- Files: `index.html`, `ko/index.html`, `CHANGES.md`.

## 2026-12-20 (3)
- Added the Naver Search Advisor ownership meta tag (`naver-site-verification`) to the `<head>` of `index.html` and `ko/index.html`. No other change: GA4, CSP and SEO tags stay as they were; Cloudflare DNS is untouched.
- Files: `index.html`, `ko/index.html`, `CHANGES.md`.

## 2026-12-20 (2)
- The site is hosted on Vercel only (Cloudflare Pages project deleted; Cloudflare still provides DNS). Removed `_headers`, which was only used by Cloudflare Pages; `vercel.json` is the one place for security headers.
- `vercel.json` cache rules: `/assets/fonts/*` one year (immutable); `/assets/img|video|icons|og/*` one day, because pictures keep their file names when replaced. Before, everything under `/assets/` was cached for a year, so a replaced picture could stay stale in visitors' browsers.
- Files: `_headers` (deleted), `vercel.json`, `README.md`, `CHANGES.md`.

## 2026-12-20
- Google Analytics 4 (G-302JM8HZZN) on every page, English and Korean (`js/analytics.js`, one `<script defer>` per page). No GA/GTM tag existed before, so nothing was duplicated; the file refuses to load twice.
- Privacy settings in the code: runs only on kempelin.com / www.kempelin.com (not on localhost, pages.dev or Vercel previews); no Google signals; no ad personalization; sends the page path only (no query string or #fragment); referrer cut to the site name; skipped when the browser sends Do Not Track or Global Privacy Control.
- CSP in `_headers` and `vercel.json` now allows `www.googletagmanager.com` (script), `*.google-analytics.com` and `*.googletagmanager.com` (img), `*.google-analytics.com`, `analytics.google.com`, `*.analytics.google.com` and `*.googletagmanager.com` (connect).
- Privacy notice (`/privacy`, `/ko/privacy`): the sentence "no cookies, no analytics" is replaced by a description of Google Analytics 4; Google LLC row in the recipients table extended. `README.md` updated.
- Files: `js/analytics.js`, all 13 HTML pages, `_headers`, `vercel.json`, `privacy/index.html`, `ko/privacy/index.html`, `README.md`, `CHANGES.md`.

## 2026-12-15 (4)
- `ko/index.html`: new start-page slogan "미국 시장은 한 번에 끝나지 않습니다." (headline, page title, Open Graph/Twitter titles, share image alt) and new sub line about one team doing Amazon, Instagram and TikTok Shop end to end at a cost that lasts. The English page is unchanged.
- Files: `ko/index.html`, `CHANGES.md`.

## 2026-12-15 (3)
- `ko/index.html`: Korean copy made plainer and less boastful. Start page: new headline ("…미국 시장의 반응부터 확인하세요", also in title, Open Graph/Twitter titles and share image alt) and new sub line; second section: "대박"/"하룻밤" lines toned down; closing line "무엇이 맞을지 함께 이야기해 보겠습니다." The English page is unchanged.
- Files: `ko/index.html`, `CHANGES.md`.

## 2026-12-15 (2)
- `ko/index.html`: start-page headline ending changed from "테스트하세요" to "테스트하셈" (headline, page title, Open Graph/Twitter titles, share image alt). The English page is unchanged.
- Files: `ko/index.html`, `CHANGES.md`.

## 2026-12-15
- "Last updated" date changed to 15 December 2026 on all document pages (`/privacy`, `/terms`, `/security`, `/support`, `/solutions/amazon`) in English and Korean.
- Files: the ten document pages under `privacy/`, `terms/`, `security/`, `support/`, `solutions/amazon/` and their `ko/` counterparts, `CHANGES.md`.

## 2026-12-14
- New document pages in English and Korean: `/solutions/amazon` (Kempelin OS for Amazon sellers, needed for the Amazon SP-API public developer profile), `/privacy`, `/terms`, `/security`, `/support` (and `/ko/...`). They are plain HTML in one folder each; new `css/pages.css` and `js/doc.js`.
- The privacy notice is no longer a pop-up on the start page: removed `#sim-privacy` from `index.html` and `ko/index.html` and its entry in `js/simulations.js`; the footer now links to the pages. `js/contact.js` no longer fills `#mailPriv`.
- `sitemap.xml` lists the new pages with `hreflang` pairs.
- Statements marked `CONFIRM` in the new pages must be checked before launch. The security pages were checked against the kempelin-os code on 2026-12-14: statements that were not true yet (second-factor sign-in, regular log review, vulnerability deadlines, backups, incident response plan) were taken out and are kept as `ADD BACK` comments.
- Files: `solutions/`, `privacy/`, `terms/`, `security/`, `support/`, `ko/solutions/`, `ko/privacy/`, `ko/terms/`, `ko/security/`, `ko/support/`, `css/pages.css`, `css/sections.css`, `js/doc.js`, `js/contact.js`, `js/simulations.js`, `index.html`, `ko/index.html`, `sitemap.xml`, `README.md`, `CHANGES.md`.

## 2026-12-12
- Business phone number updated to +82 10 8275 1804 (`content/contact.js`); the placeholder is gone. It is shown on both pages and used by the call link.
- Files: `content/contact.js`, `README.md`, `CHANGES.md`.

## 2026-12-02
- Business address from the company registration entered in both languages (H Tower, Daechi-dong); Korean privacy line now uses the registered name 주식회사 켐펠린.
- Phone set to the temporary placeholder 010-0000-0000 (`content/contact.js`); replace with the real number.
- Files: `index.html`, `ko/index.html`, `content/contact.js`, `CHANGES.md`.

## 2026-12-01
- Added the website from the hand-over ZIP (first import).
- Added `_headers` (security headers for Cloudflare Pages). HSTS without `includeSubDomains`/`preload`; pictures, videos and icons cached one day.
- Three.js is now served by the site itself: added `vendor/three.min.js` (r128, from the npm package `three@0.128.0`); removed `js/three-fallback.js` and its `<script>` tag; removed `https://cdnjs.cloudflare.com` from the CSP in `_headers` and `vercel.json`.
- `ko/index.html`: the Three.js path was `vendor/three.min.js` (404 on `/ko/`); now `../vendor/three.min.js`.
- Files: `index.html`, `ko/index.html`, `js/three-fallback.js` (deleted), `vendor/three.min.js`, `_headers`, `vercel.json`, `README.md`, `CHANGES.md`.
