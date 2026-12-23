# Core rules

Apply to every new page or app in imago, whatever the idea.

## Stack

- Vanilla HTML + JS. No framework, no build step.
- One self-contained `.html` file per prototype by default. Split into `scripts/` only for code shared by 2+ pages.
- No CDN, no external `<script>`, `<link>` or `@import`. An external script blocks the first paint offline.
- Fonts: link `fonts/fonts.css`. Never a Google Fonts URL.
- Dexie (`scripts/dexie.min.js`) only when the page stores multi-record data. Single-state tools use `localStorage`.

## Look

- Mobile-first. Design for a phone, then widen.
- Light mode only. Declare `color-scheme:light` in `:root`.
- Exception: the user explicitly asks for a dark or themed app.

## Page head

Every page needs the PWA meta set (theme-color, apple-mobile-web-app-*, manifest, icons).

`node scripts/register-html.js` adds the missing tags and registers the page in the launcher and service worker.

## Offline

- Every page must work offline after one online visit.
- Never put the network on the path to the first screen.
- A page that needs the network (scrapers, live prices) degrades to a clear message offline.

## Never

- Never commit or push unless told, that turn.
- Never hardcode private data (names, balances, real records) in a page. Use demo seeds.
- Never delete or rewrite existing user data silently. See `data-app.md`.

## Reference

- Register script: `scripts/register-html.js`
- Fonts: `fonts/README.md`
- Service worker: `sw.js` (bump `CACHE_NAME` to force a cache drop)
