# Button

A tilted, printed block that is pushed into its own shadow when pressed: the main action of a screen.

- Markup: `<button class="mime-button">`. The consumer supplies the label (one verb or word, sentence case; Bangers uppercases it) and an optional leading icon.
- Variants: default `action` (yellow), `mime-button--energy`, `mime-button--success` (found, confirm), `mime-button--danger` (pass, remove), `mime-button--large` for the stage's main action (`mime-size-tap-lg`, `mime-text-headline`).
- Press: the block travels its full depth (`mime-punch-md`, `mime-punch-lg` when large) into its shadow, which closes, then springs back on `mime-ease-pop`.
- `disabled` turns it flat and straight on `surface-sunken` with `text-muted`.
- One main button per screen, bottom centre. Height is a minimum (`mime-size-tap`). Use a plain button for secondary or per-row actions.
- Never put a gradient on it.
