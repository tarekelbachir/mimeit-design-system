# Setting

A label and slider, with the current value shown as an oversized tilted sticker.

- Markup: `<div class="mime-setting"><label for="x">…</label><output class="mime-sticker mime-display" for="x">3</output><input id="x" type="range"></div>`. The consumer keeps the output in step with the input.
- The sticker is `action` with its `action-edge`, tilted `mime-tilt-sticker`, set in `mime-text-headline`.
