## Setup

Run PWA:

```shell
npx serve .
```

## Development

When you add a new `.html` file, register it with the PWA and index launcher by running:

```shell
node scripts/register-html.js
```

## Guide

Not every rule fits every idea. `rules/` splits them by intent, and `CLAUDE.md` says which to read.

| File | Covers |
|---|---|
| `rules/core.md` | Vanilla JS, mobile-first, light mode, offline, page head |
| `rules/prototype.md` | Picking rules by intent, MVP bar, tiers, graduation |
| `rules/ui.md` | Tokens, layout, sheets, toasts, chips, empty states |
| `rules/data-app.md` | Dexie, UUIDs, import/export/reset, remembered state |
| `rules/components.md` | Proven sliders, charts, timelines, with source pages |

## PWA caching

The service worker precaches only the launcher shell (`index.html`, `archive.html`, `seldom.html` + shared css/js/icons). Every prototype page is cached the first time it's opened online — so an install stays small as pages pile up here, and a tester never pulls the whole playground at once.

Pages and scripts open from the saved copy first and are refreshed behind it, so a change you deploy shows up on the next open after that, not the one that fetched it. A page you've never opened isn't available offline. Opening it offline serves `offline.html` (a "visit once online" message), not the page. Once opened online, it works offline like the rest.

Bump `CACHE_NAME` in `sw.js` to force every client to drop its cache.

Fonts are self-hosted in `fonts/` (see its README), so no page waits on Google Fonts. Link `fonts/fonts.css` (or `../fonts/fonts.css` from a subfolder) instead of a Google Fonts URL, and keep scripts local too: an external script blocks the page.

## Next: public testing

Goal: open a few apps here to outside testers with a shared feedback module, keep the rest private and unreachable.

Steps, low-risk first:

1. Separate the public build. Client-side flags (`owner-mode.js`, `feature-flags.js`) only affect UI — the static files still serve to anyone with the URL. Add a step that copies allowlisted apps + their assets into `dist/` and deploy that; private pages never reach the host.
2. Feedback module. Shared drop-in (see `TODO.md`): offline queue in Dexie, tagged by app/screen, syncs on reconnect.