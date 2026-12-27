# GameMode

The sheet of a game mode: its illustration, name and pitch, the facts at a glance, the rules, and Play.

- Markup: `<figure class="mime-mode-hero">` (illustration, then a `figcaption` with the `h2`, a muted pitch and `<ul class="mime-meta-chips">` with icons), `<div class="mime-info-tiles">` of `mime-card mime-info-tile` (eyebrow with icon, `<strong>` value), a `mime-card mime-rules` with an `<ol>`, and a large Play button that stays at the bottom.
- The name sits under the picture on paper, never over it, so it keeps its contrast. Meta chips use icons, not emoji.
- Mode illustrations come from the API; `assets/Illustrations/default-image.jpg` is the fallback.
- Source: `apps/mobile/src/app/game-modes-list`, `shared/modals/game-rules-modal`.
