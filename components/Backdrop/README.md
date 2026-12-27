# Backdrop

A still, printed background that gives a screen depth without moving behind the text: rays for the word screen, paper cut-outs for results and menus.

- **Rays**: add `mime-backdrop mime-backdrop--rays` to the screen (it combines with `mime-stage`). Alternating `surface-sunken` and `bg` rays burst from the centre, behind the word to mime or a round transition; the wave still rises over them. Not on the yellow turn screen (`mime-stage--turn`), which is already the loud thing. Move the centre with `--mime-backdrop-x` and `--mime-backdrop-y` (default 50%) to sit behind the loud thing.
- **Cut-outs**: add `mime-backdrop` and, as its first children, up to four `<span class="mime-backdrop__cut" aria-hidden="true">`. They take fixed places at the corners, in `action`, `energy`, `success` and `surface`, each with its own edge and a hard `mime-punch-md` shadow, and are cut off by the screen's edges. Use them on results and menus, not behind the word to mime; the app has its own set (`Theatre`), so this is for the website and the Cast screen.
- One backdrop per screen; never both.
- Both play one entrance (`mime-motion-slow`) and then stay still; with reduced motion they appear in place. Nothing drifts.
- Text keeps its contrast: rays only alternate `bg` and `surface-sunken`, both grounds of `mime-color-text`.
- Not yet in `@mimeit/design-system` 0.1.0: port this CSS to `css/components.css` (a minor version).
