# RoundHeader

Where the game is: the round and the turn, and a progress bar over the whole game.

- Markup: `<div class="mime-round-header">` with `<p class="mime-round-header__label">` and `<div class="mime-progress" role="progressbar" aria-valuenow="…">` holding `<span class="mime-progress__bar">`. Set the progress with `--mime-progress` (a percentage).
- The bar fills in `action` with an ink edge, on `surface-sunken`.
- Source: `apps/mobile/src/app/next-player`.
