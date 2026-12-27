# TeamRanking

The final ranking by team: place, team, points, then each player with what they mimed.

- Markup: `<section class="mime-card mime-team-rank">` with `<header class="mime-team-rank__head">` (rank `mime-badge`, `mime-title`, `mime-team-rank__points`) and an `<ol>` of players (`mime-team-rank__place`, name, `mime-team-rank__mimes` with the hand icon).
- `mime-team-rank--first` fills the winner's header with `action`. Places are numbers in badges, not medal emoji.
- In individual mode use `Ranking`.
- Source: `apps/mobile/src/app/results`.
