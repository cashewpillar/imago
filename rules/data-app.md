# Data apps

Apply when the app stores records the user would be upset to lose.

Skip for calculators, visualizations, toys and one-shot tools.

## Storage

- One Dexie DB per app: `<Name>DB` (`MedsDB`, `LaundryDB`).
- Schema string style: `'id, indexedField, updatedAt'`.
- `id` is a string UUID from `crypto.randomUUID()`. Never auto-increment.
- Every record has `createdAt` and `updatedAt` (ISO strings).
- Schema changes are new `db.version(n)` blocks. Additive only; never drop user data.
- Boolean needing an index: store `0/1`.
- Unique names: store a normalized `nameKey` with `&nameKey`.
- Records carry their own label next to any foreign id, so they survive a missing reference.
- Single-state tools (one object, no list) use `localStorage` and still offer a backup export.

## Export

- JSON, pretty-printed, downloaded through a Blob and a hidden `<a download>`.
- Filename: `<app>-export-YYYY-MM-DD.json`.
- Envelope: `{ app, version, exportedAt, <tables> }`.
- Toast "Export downloaded" after.

## Import

- Parse and validate fully before touching the DB. A bad file never wipes anything.
- Check `app` matches ("Not a Meds backup file").
- Sanitize per record. Drop invalid rows and report "N invalid skipped".
- Two modes, both in the data menu:
  - Merge: idempotent. Re-importing the same file changes nothing. Match by `id`.
  - Reset & import: confirm first, run in one `db.transaction`.
- Report counts after: added, updated, skipped.
- Merge never deletes.

## Reset

- Confirm copy: "Export first if you want a copy."
- Also clears the app's remembered UI state.

## No silent data loss

- No default (last-write-wins, auto-merge, overwrite) may destroy data unseen.
- Any overwrite or delete shows what is affected, or is undoable.
- Clock-based defaults only preselect. The user decides.
- A known data-loss limit is a defect to fix, not a footnote.

## Remember last input state

Use `localStorage`, not Dexie. It is per device.

- Key: `imago-<app>-ui`, one JSON object.
- Load: `Object.assign(defaults, stored)` inside try/catch.
- Validate stored values against allowed enums. A bad value falls back to the default.
- Drop stale references (a filter pointing at a deleted item).
- Remember: tab, filters, sort, search, in-progress draft, last-used selection.
- Don't remember: open modals, transient errors.

## Data menu

- One icon button in the header opens a sheet with Import, Export, Reset.
- Each row: icon, title, small subtext. Reset in danger color, last.

## Seeding and demos

- First-run seed fills an empty list once, guarded by a per-source flag. Never one overall `count()`.
- Finance-like or personal apps get an explore mode: a throwaway demo DB, a yellow banner, an "Exit demo" toggle, relative dates, round fake amounts. Real data is never touched.
- Money on screen is maskable: eye toggle, blur, shared key.

## Owner and feature flags

- Hidden features sit behind `imago-feature-*` flags.
- Owner mode: tap the title 5 times within 2s.

## Reference

- Best merge/replace import: `meds.html`, `laundry.html`
- Best export envelope + legacy import: `food-v2.html`
- Explore mode: `scripts/explore-mode.js`, `scripts/*-demo.js`
- Privacy mask: `scripts/privacy-mask.js`
- Feature flags and owner mode: `scripts/feature-flags.js`, `scripts/owner-mode.js`
- Finance import/export decisions: `TODO_FINANCE_IMPORT_EXPORT_RULES.md`
- Sync rules for graduated apps: `../fin/docs/SYNC.md`
