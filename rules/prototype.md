# Prototype lifecycle

How an idea moves through imago. Read before creating a page, or when asked to promote, archive or launch one.

## Pick the intent first

| The idea is | Apply | Bar |
|---|---|---|
| A toy, visual or math experiment | `core.md` | One file, no storage |
| A tool or calculator | `core.md`, `ui.md` | One file, `localStorage` at most |
| A tracker or log with real data | `core.md`, `ui.md`, `data-app.md` | MVP below |
| A UI interaction to test | `core.md`, `ui.md`, `components.md` | One screen, demo data |

When unsure, ask the user once which row fits.

## MVP bar for a data app

- Add, edit, delete.
- Import, export, reset (see `data-app.md`).
- Remembers last input state.
- Mobile layout checked.
- Empty state and demo seed.
- Reference: `food-v2.html`, `laundry.html`, `meds.html`.

## Tiers

| Tier | Where | Meaning |
|---|---|---|
| Active | `./*.html` | Useful now |
| Seldom | `seldom/` | Occasional use |
| Archive | `archive/` | Retired, kept for reference |

- New pages start active.
- Moving a page between tiers: move the file, then run `node scripts/register-html.js`.
- Archive means "don't extend". Mine it for components, see `components.md`.

## Graduation

A page graduates to its own repo when:

- The user uses it daily with real data.
- It needs several devices (sync, sign-in).
- It has core features: export/import, reset, demo mode.

Steps: `PROMPT-LAUNCH.md`. After extraction, the page moves to `archive/`.

Graduated apps add what imago lacks:

- Google sign-in and background sync.
- Whole-app service worker precache.
- Update-ready bar.
- Their own docs (`SYNC.md`, `OFFLINE.md`).

Don't build those in imago.

## Clusters

- Pages sharing one Dexie DB link to each other (`.nav-links` or a "Pages" dropdown).
- A cluster graduates together.
- Known clusters are listed in `PROMPT-LAUNCH.md`.

## Reference

- Tier mechanics: `scripts/register-html.js`
- Launch steps and cluster list: `PROMPT-LAUNCH.md`
- Graduated examples: `../fin`, `../notes`
