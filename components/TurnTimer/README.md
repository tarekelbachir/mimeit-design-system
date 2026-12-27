# TurnTimer

Seconds left in the turn, in Bangers at the top centre of the play screen.

- Markup: `<p class="mime-timer" role="timer">61<small>s</small></p>`. Numbers are tabular so they don't jump.
- `mime-timer--critical` for the last 10 seconds: `text-danger`, and the stage wave (`Stage`) keeps rising behind.
- Source: `apps/mobile/src/shared/ui/turn-timer` (its waves are the `Stage` wave).
