# PlayerList

The setup list: an "add" field whose placeholder is the call to action, then one row per player with the flag of the language their words come in.

- Markup: `<div class="mime-field mime-field--add">` (input, contacts `mime-plain-button`), then `PlayerRow`s that start with `<img class="mime-flag">` from `assets/Flags/`.
- Tapping the flag picks the player's language; tapping the name renames.
- Source: `apps/mobile/src/app/players` (`add-player-input`, `player-chip`, `players-manager`).
