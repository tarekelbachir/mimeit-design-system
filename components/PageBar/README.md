# PageBar

The row of square printed buttons at the top of every screen: back on the start side, settings, cast and rules on the end side.

- Markup: `<div class="mime-page-bar">` with a back `mime-icon-button`, then `<div class="mime-page-bar__end">` holding the tools. Each button has an `aria-label`.
- Icons: `assets/Icons/` (`arrow-back-outline`, `settings`, `cast`, `book-outline`), inlined so they take `currentColor`.
- Show only the tools the screen needs; during a turn the rules button may sit at the bottom end instead.
- Source: `apps/mobile/src/shared/ui/page-fabs`.
