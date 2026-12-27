# TutorialStep

One card of the rules tutorial: the step number, where you are, an illustration, a title and two or three short lines with the key words picked out.

- Markup: `<article class="mime-card mime-step-card">` with `mime-step-card__number`, a muted "Step n of 7", the illustration (`assets/Illustrations/slide-tp-1.png` … `slide-tp-7.png`), an `h3` and a `<p>` whose key words are `<strong>` (`text-accent`).
- Cards stack and swipe sideways; the next one peeks behind.
- Source: `apps/mobile/src/shared/ui/mechanism-rules-carousel`, `shared/modals/game-rules-tutorial-modal`.
