# PageHeader

The top of a setup screen: an eyebrow naming the step, the choice in Bangers, one sentence under it.

- Markup: `<header class="mime-page-header">` with `<p class="mime-eyebrow">`, a `mime-display mime-headline` title and a muted sentence.
- `.mime-eyebrow` is the only tracked, uppercase body text: `mime-text-caption`, weight 800, `mime-color-text-accent`. Use it for labels above a title ("Game mode", "Winning team", "Your turn"), never for sentences.
- Source: `apps/mobile/src/shared/ui/page-hero`.
