# WordCard

The part to mime, big, with its translation in the player's language, and the next part waiting smaller below.

- Markup: `<div class="mime-part">` with `<p class="mime-part__main">` (`mime-text-word`, double ink) and `<p class="mime-translation">` holding a round flag and the translation. The next part is `mime-part mime-part--next` with `aria-hidden="true"`.
- Show the translation only when the player's language differs from the word's.
- A combination is a subject then an action; the player mimes the first, then the second.
- Source: `apps/mobile/src/app/guess-combination`, `shared/ui/part-translation-fallback`.
