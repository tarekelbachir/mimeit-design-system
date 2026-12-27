# Countdown

The five seconds before a turn: whose turn, the count, and a way out.

- Markup: `<div class="mime-countdown" role="dialog">` with `mime-countdown__name`, `mime-countdown__number` (`aria-live="assertive"`, then "Go!"), a muted cue and `mime-countdown__actions`.
- Cancel is `mime-button--paper`: the quiet partner of a main button. Start skips the wait.
- Source: `apps/mobile/src/shared/ui/turn-countdown`.
