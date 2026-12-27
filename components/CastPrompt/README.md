# CastPrompt

The step before a game that offers to cast it to a TV.

- Markup: `<section class="mime-card mime-cast-prompt">` with a headline, a muted sentence, `<div class="mime-cast-prompt__stage">` holding the TV block, a connect `mime-button--paper` with the cast icon, the large Skip and a `mime-checkbox`.
- The rings are static printed circles; nothing pulses.
- Hidden for good when the box is ticked, or from Settings › Preferences › Show the Cast step.
- Source: `apps/mobile/src/app/game-cast-prompt`.
