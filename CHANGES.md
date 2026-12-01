# Changes

## 2026-12-01
- Added the website from the hand-over ZIP (first import).
- Added `_headers` (security headers for Cloudflare Pages). HSTS without `includeSubDomains`/`preload`; pictures, videos and icons cached one day.
- Three.js is now served by the site itself: added `vendor/three.min.js` (r128, from the npm package `three@0.128.0`); removed `js/three-fallback.js` and its `<script>` tag; removed `https://cdnjs.cloudflare.com` from the CSP in `_headers` and `vercel.json`.
- `ko/index.html`: the Three.js path was `vendor/three.min.js` (404 on `/ko/`); now `../vendor/three.min.js`.
- Files: `index.html`, `ko/index.html`, `js/three-fallback.js` (deleted), `vendor/three.min.js`, `_headers`, `vercel.json`, `README.md`, `CHANGES.md`.
