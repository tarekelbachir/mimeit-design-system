# WordCard

The word to mime, read at arm's length in a fraction of a second.

- Markup: `<article class="mime-card mime-word-card">` with one `mime-word-card__part` per part and `data-state`: `now` (huge), `wait` (small and muted), `found`, `lost`.
- When the first part is found it shrinks above and the second takes its place: only one thing is ever large.
- `mime-word-card__other` repeats the part in the app's language when the player's words come in another, with its flag.
- The size follows the card (`cqi`), then shrinks until the longest word fits on a line.
- In Run, throwing the card aside passes; the hint says so while passes are left.
