# UI rules

Apply to any page with a screen.

## Two layers

| Layer | Rule |
|---|---|
| Behavior (below) | Always follow. Usability, not style. Holds on any look. |
| Look and feel | Free. Each page gets its own identity from its idea. |

## Look and feel: design it fresh

- Start from the idea, not from another page. A sleep alarm, a recipe box and a budget table should not feel alike.
- Choose palette, fonts, radii, density, layout and personality for this page.
- Don't copy another page's CSS just to be consistent. Sameness is not a goal here.
- Self-hosted fonts in `fonts/` are available. Add a new one the same way (see `fonts/README.md`).
- Light mode, unless the user asks otherwise.

Existing pages show how far it can go:

| Page | Feel |
|---|---|
| `decisions.html`, `meds.html` | Flat, system font, one accent |
| `food-v2.html`, `laundry.html` | Warm, handwritten display font, sage/rust/amber |
| `DCA.html` | Green, Space Grotesk, one narrow column |

These are examples, not a menu. Never reuse a palette because it's there.

## Color meaning (any palette)

- Each status is a pair: tint background + text color.
- Keep meaning stable within a page: good, warning, danger each get one color.
- One color per column or category kind. Never reuse a color for a second meaning.
- Contrast stays readable on a phone in daylight.

## Mobile behavior

- Inputs, selects, textareas: `font-size:16px`. Anything smaller zooms on iOS.
- Buttons: `touch-action:manipulation`.
- Body: `min-height:100vh; min-height:100dvh`.
- Use `env(safe-area-inset-*)` on sticky and fixed bars.
- Tap target 36px minimum (icon buttons), 44px for table sort headers.
- Viewport meta never disables zoom.

## Layout

Defaults that worked. Change them when the idea calls for it.

- Sticky header with title and actions on the right.
- Centered column, 16px side padding, bottom padding so a FAB never covers content.
- Max width by page type:

| Page type | Max width |
|---|---|
| Single-column tool | 560px |
| Card/list app | 940px |
| Table app | 760–1100px |

- No bottom nav. Use header tabs, a segmented control, or a "Pages" dropdown.
- Cross-linked page clusters share a header `.nav-links` bar.

## Primary action

- Desktop: Add button in the header.
- Phone (`≤640px`): header button hides, FAB appears (48px dark circle, bottom-right 18px).

## Sheets and modals

- Phone: bottom sheet (`border-radius:18px 18px 0 0`, `max-height:92dvh`, slide-up).
- `≥640px`: the same sheet becomes a centered card.
- Tap backdrop to close.
- Footer order: Delete (left, danger), Cancel (ghost), Save (primary).
- Add mode hides Delete.
- Autofocus the first field.

## Testability hooks

One generic checker (`verify-page`) drives any page that carries these hooks. A lint flags pages that don't. Modals only for now; one row per component as more land.

| Component | Element | Hook |
|---|---|---|
| Modal | Root (`<dialog>` or overlay div) | `data-testid="modal"` and a unique `id` |
| Modal | Anything that opens it | `data-opens="<modal id>"` |
| Modal | Close button inside it | `data-testid="modal-close"` |

Rules:
- Put `data-opens` on the clickable element itself (the `<button>`), not a wrapper.
- Rows rendered from data: add `data-opens` in the render template.
- Modal opened only by code (no click trigger): `<!-- allow: no-testability-hooks -->` skips the lint for the file.

Example:

```html
<button type="button" data-opens="gd">My gear</button>
<dialog id="gd" data-testid="modal">
  <button type="button" data-testid="modal-close" aria-label="Close">✕</button>
</dialog>
```

## Entry speed

- Pre-fill from the last add (name, type, account).
- Default date is today.
- Optional fields collapse under "more".
- Quick-pick chips beat dropdowns for 5 or fewer choices.

## Feedback

- Toast: fixed bottom-center pill, 2.2s, `pointer-events:none`.
- Errors: red toast, never `alert()`.
- Delete: confirm sheet with plain copy ("Delete this entry?"), or undo toast (5s) when the action is cheap to reverse.
- Prefer undo over confirm when possible.

## Lists and tables

- Tables collapse to cards at `≤640px`.
- Sort ties fall back to title so rows don't jump.
- Hidden columns and sort persist per device.
- Filters are chips with a clear selected state and optional count badge.
- A filter that narrows the view shows as a dismissible chip ("Mar 2026 ✕").

## Search

- `type=search` with a leading magnifier icon.
- Tint the field while it holds a value.

## Empty states

- Centered, faint, short copy ("Nothing logged yet").
- One CTA button when there is an obvious first action.

## Summary first

- Top of page: 2–3 summary cards. Label, large value, faint sub-line.
- Verdict before inputs on calculator pages.
- Show the arithmetic behind a derived number, one tap away.

## Copy

- Plain and short. Voice can match the page's personality.
- Name things by what the user calls them, not by what the code calls them.

## Don't

- Don't use `alert()` or `prompt()`.
- Don't pull a UI library or icon font.
- Don't hide the primary action behind a menu.

## Reference

- Behavior done well: `food-v2.html` (sheets, empty states), `decisions.html` (table → cards, 16px select trick), `laundry.html` (undo toast, confirm sheet, safe-area)
- Reusable interactions: `rules/components.md`
