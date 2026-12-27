# TeamCard

Team setup: one card per team, a shuffle button between them, and an arrow on each player to move them across.

- Markup: `<section class="mime-card mime-team-card">` whose `mime-card__header` holds the letter badge (`A`, or `mime-badge--b` for `B`), the `mime-title` and a count badge; the body holds an add field and `PlayerRow`s with a move arrow (`arrow-down` / `arrow-up`). Between the cards, `<div class="mime-team-swap">` with the shuffle `mime-icon-button`.
- Teams carry a letter as well as a colour.
- Source: `apps/mobile/src/app/players/components/players-manager`.
