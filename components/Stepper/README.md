# Stepper

A number of the game, changed in steps by two thumbs-sized buttons, with the value between them as a sticker.

- Markup: a `mime-option` line holding `<div class="mime-stepper">`: a `mime-icon-button`, `<output class="mime-sticker mime-display">`, a `mime-icon-button`. Each button names what it changes ("Less: Rounds").
- For the few values a group argues over: rounds (1 to 7) and seconds per turn (50 to 200, by tens). A slider (`Setting`) is hard to set with people leaning in; keep it for volumes.
- Buttons disable at the ends of the range. Its value is announced through the `<output>`.
