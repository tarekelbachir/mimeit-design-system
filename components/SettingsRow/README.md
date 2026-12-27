# SettingsRow

One line per setting, the same shape in the settings and in the game set-up.

- Markup: `<label class="mime-option">` with an icon, `mime-option__text` (`mime-option__label`, `mime-option__hint`) and the control: a `Switch`, a `Stepper`, a range with its `<output>`, or an arrow for a line that opens another page of the programme.
- The whole line is the target. The hint says what changes for the player, not what the option is called.
- A choice between two looks (Light, Dark) is a `Segment` on its own line.
- In the game set-up the icons are left out: there are at most seven lines and the values are what matters.
