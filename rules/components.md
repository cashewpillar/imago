# Component recipes

Proven interactions worth copying. Read the source before rebuilding one.

Copy the behavior, not the styling. Restyle every component to the new page's own look (see `ui.md`).

Active tier is the baseline. A few archive and seldom pages are here because the interface is the best version of its kind.

## Inputs

| Need | Pattern | Source |
|---|---|---|
| Split 100% across items | Lock-aware allocation sliders. Range + number + lock per row; unlocked rows rescale proportionally; total turns green at 100. Mobile adds ‹ › steppers. | `archive/time.html` (`onAllocChange`) |
| Edit a number in place | Click-to-edit chip. Tap swaps to an input sized to content. Accepts `150k`, `1.2m`, `₱1,000`. | `archive/savings.html` (`startAllocEdit`) |
| Place blocks on a day | Drag-to-paint timeline: 15-min snap, long-press to paint on touch, repainting the same category erases (free undo), adjacent blocks merge. | `seldom/time.html` (`renderTimeline`) |
| Resize day segments | Stacked bar with draggable dividers and a ghost of the previous day. | `archive/day.html` |
| Pick a time with feedback | Primary slider with its own accent and a labelled scale. | `seldom/4d-playground.html` |
| Pick from user-defined values | Pill-list editor with color swatch and suggestions. | `archive/expenses.html` |
| Import from a bank statement | CSV → preview table → confirm. Month inferred from filename. | `archive/expenses.html` (`confirmCsvImport`) |
| Get data from a site that blocks fetch | Bookmarklet scrapes, copies payload, user pastes to import. | `seldom/cebpac-flight-finder.html` |

## Outputs

| Need | Pattern | Source |
|---|---|---|
| Charts | Hand-rolled canvas as a custom element. No chart library. Line, donut, bar, stacked bar. | `scripts/finance-charts.js`, `scripts/time-chart.js` |
| Chart → table drilldown | Click a bar to filter the table; dismissible date chip shows the filter. | `archive/expenses.html` |
| "How was this computed?" | Breakdown modal, one section per term, arithmetic shown. | `archive/performance.html` (`breakdownSection`) |
| Summary with math | Headline value over a dashed mono ledger with a bold total row. | `archive/savings.html` (`renderSummary`) |
| Toggle series | Legend click hides a line. Hidden set persists per page. | `scripts/finance-charts.js` |
| Walk through rows | Full-screen slideshow, mark each row done. | `seldom/meralco-multi-account.html` |
| Pan and zoom canvas | Pointer events, pinch zoom around a fixed point, instrument-style mono readout. | `seldom/ulam-spiral.html` |

## Chart rules

- Size canvas to `devicePixelRatio`.
- Redraw on `ResizeObserver`, `visibilitychange`, `pageshow`.
- Empty data: draw "No data" in the canvas, never an empty box.
- Hairline grid, small muted axis text, 15% y headroom.
- Abbreviate large numbers (`1.2k`, `₱3.4m`).
- Hover: dashed guide line, one callout per series in its own color. Touch uses the same handlers.
- Series colors come from the page's palette. Each series keeps one color across chart, legend and table.
- Rebase indexes to 100 when comparing series.
- Existing palette, if you want a neutral start: `#1baf7a #eb6834 #2a78d6 #eda100 #e87ba4 #008300 #4a3aa7 #e34948`.

## Behaviors

| Need | Pattern | Source |
|---|---|---|
| Undo | Capped undo stack (5) plus 30-day trash. | `archive/voice-queue.js` |
| Hide sensitive numbers | Eye toggle, blur, default revealed, one shared key. | `scripts/privacy-mask.js` |
| Pin favorites | Star toggles entries at runtime. | `scripts/pin-items.js` |
| Try without risk | Explore mode on a throwaway DB. | `scripts/explore-mode.js` |
| Rate or value history | Log each change, show the last 10, say "history starts tracking from now". | `archive/savings.html` |
| Hidden columns | Per-device list persisted so ignored columns stay hidden. | `social-activities.html` |
| Bulk edit | Select-all plus bulk action bar. | `seldom/meralco-multi-account.html` |

## Not worth reusing

- Graph/web/story toys: `thoughtweb`, `storygraph`, `pollination`, `architect`, `scratchspace`, `story`.
- Static invest pages: comparison, risk matrix, conviction statement.
- `imago-export.js`: localStorage-only, overwrite-only, used by nothing. Follow `data-app.md` instead.
