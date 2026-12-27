# TeamScore

In team mode: the team's points, the passes left, and the two answers, pass or validate.

- Markup: `<div class="mime-score-bar">` with `<span class="mime-score-pill">` (check icon, points) and `<ol class="mime-pass-tokens" aria-label="…">` of five `<li>`, `data-used` on each pass spent. Then `<div class="mime-score-actions">` with a `mime-button--danger` and a `mime-button--success`, each with its icon.
- In imposed mode the pass is a swipe to the left; the button repeats it for those who can't swipe and is disabled when no pass is left.
- Source: `apps/mobile/src/shared/ui/turn-score-controls` (team mode), `app/imposed-swiper`.
