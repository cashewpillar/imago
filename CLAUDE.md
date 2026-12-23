# imago

## Workflow

Because there's no test suite or CI gate here, human review is the only correctness check — so:

- Do the whole task in one pass. No chunking, no stopping between steps for review.
- Do **not** `git add` / commit / push unless told to, that turn.

## Rules index

Building a new page or app? Read the files that match the intent. Skip the rest.

| Intent | Read |
|---|---|
| Any new page or app | `rules/core.md`, `rules/prototype.md` |
| Has a screen | `rules/ui.md` |
| Stores user records | `rules/data-app.md` |
| Needs a slider, chart, timeline, import flow, etc. | `rules/components.md` (copy from the named source page) |
| Moving a page between tiers or launching it as its own repo | `rules/prototype.md`, `PROMPT-LAUNCH.md` |

## Conventions

- Active pages (`./*.html`) are the reference. `seldom/` and `archive/` are mined only for the components listed in `rules/components.md`.
- Every new page gets its own look and feel. `rules/ui.md` fixes behavior (mobile, feedback, data), not style. Don't borrow another page's palette or CSS to "stay consistent".
- A rule can be broken when the user asks. Say which rule you broke.
- New rule from the user? Add it to the matching `rules/` file, not here.
