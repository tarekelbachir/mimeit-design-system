# Podium

The end of the game: three blocks on the boards, the winner in the middle with the mime on top.

- Markup: `<ol class="mime-podium">` in the order second, first, third, each `<li data-rank="…" style="--mime-rank:…">` with a `Puppet`, `mime-podium__name` and `mime-podium__block` (rank and points).
- Blocks rise one after the other, third first; the winner's comes last. Only then does the board above change from "Results" to "Emma wins!" or "It's a tie!", with confetti.
- Two blocks for two players or two teams; a tie puts both at the same height. Names of a team are in the ranking, not here.
- Under it: the full `Ranking` (with the medals) and the evening's scores, as two small buttons; then Rematch, the main action, and Back to modes.
- `mime-medals` lists the distinctions (mime of the game, telepath, comeback…) in the programme: an icon, a name, the fact behind it.
- Replaces `WinnerCard` and `TeamRanking`.
