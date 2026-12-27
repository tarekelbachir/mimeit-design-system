# Stage

The full-screen play surface, read from across the room: next player, the word to mime, and time as a rising wave.

**Not for the app**, which plays on the `Theatre`: there the `Curtain` tells the time and `HandOver` replaces the yellow sheet. Use `Stage` for the website, the Cast screen and any page without the theatre.

- Markup: `<div class="mime-stage">` with three rows: a top line, `.mime-stage__center` and `.mime-stage__actions`. It is a size container, so `mime-word` and `mime-stage-name` scale with its width.
- Time: add `<div class="mime-stage__wave">` first and set `--mime-elapsed` (0 to 1) on the stage; the `wave` colour rises from the bottom. Text stays `mime-color-text`, legible on the wave.
- `mime-stage--turn` makes the "You're up" screen one loud `action` sheet: text in `on-action`, buttons turn to paper (`surface` with `action-edge`). Don't add rays behind it.
- `mime-enter` pops in (`mime-motion-slow`, `mime-ease-pop`); reduced motion collapses it.
- Works in both orientations; the app shell adds safe-area insets.
