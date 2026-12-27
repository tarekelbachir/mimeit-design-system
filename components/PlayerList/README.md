# PlayerList

The cast list: one hanging sheet with every player, the field to add one, and the choice between one by one and teams.

- Markup: a `mime-card mime-strings` sheet holding a `Segment` (when the mode allows both formats), `<ol>`s of `PlayerRow`s and a `mime-field` at the foot.
- Each row starts with the flag of the language that player's words come in; tapping it opens the languages in the `Programme`. Tapping the name renames.
- **Teams** split the same list under a lettered `Badge` (A yellow, B orange); an arrow moves someone across, and Shuffle mixes both. There is no separate team screen.
- Only the list scrolls; the field stays in view. New players come in from the bottom and the list follows.
- When there are too few, the sheet says how many are missing in `text-danger`, and Continue stays disabled.
