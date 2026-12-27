# Token

A round paper prop hanging on one string: every secondary command of the stage, where a header would have been.

- Markup: `<span class="mime-hang"><button class="mime-icon-button mime-token" aria-label="…">` holding an icon or a flag. The string is part of `mime-hang`.
- Tokens hang in two groups under the valance: what leads away (back, language) at the start edge, what sets things up (rules, cast, settings) at the end edge. Five at most.
- Each view has its own set. Changing view pulls the old tokens up and lets the new ones down, 45 ms apart, in `mime-motion-fly`; those both views share stay still.
- States: `data-on` (success) for a live connection, `aria-pressed="true"` (danger) for a muted microphone. Change the icon or the label too, never the colour alone.
- `mime-token--word` is for "End turn", the one command that needs a word.
- Size: `mime-size-tap`. Pressing pushes it into its shadow, like every printed block.
