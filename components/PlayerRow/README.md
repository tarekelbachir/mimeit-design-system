# PlayerRow

One player in the setup list: their name, then per-row actions.

- Markup: `<div class="mime-player">` with `<button class="mime-player__name mime-display">` (tap to rename) and plain buttons for move and remove, each with an `aria-label`.
- Same pill shape and height as `Field`, so the "add" field sits at the end of the list. Long names truncate with an ellipsis.
- Start the row with the player's language flag (`<img class="mime-flag">`, see `PlayerList`).
