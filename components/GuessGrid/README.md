# GuessGrid

The answer bar under the word: tap whoever found it. In teams, two buttons.

- Markup: `<div class="mime-answers">` with a `mime-answers__title` and `mime-answers__grid`.
- **One by one**: a paper button per other player. The player who mimes is never in the list. Run adds Pass (energy) last, with the passes left: "Pass · 2".
- **Teams**: `data-team`, Pass (energy) and Found (success), Found twice as wide.
- It stays at the bottom, within reach of both thumbs, and never scrolls: above six names the buttons get smaller, three per row.
- A tap throws a `+1` from the button (`Stamp`), and moves on without asking.
- It covers what `TeamScore` did.
