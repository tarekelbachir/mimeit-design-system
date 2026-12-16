# @mimeit/design-system

The Mime It brand, shared by every app. One token file generates what each platform needs.

- [`DESIGN.md`](DESIGN.md): design rules and reasons
- [`docs/repositories.md`](docs/repositories.md): how the apps split into their own repositories
- `dist/preview.html`: open in a browser, works offline

## Install

Apps pin a git tag, so each one upgrades when it is ready.

```bash
npm install github:tarekelbachir/mimeit-design-system#v0.1.0
```

If this repository is private, each app's CI needs read access to it.

### Next.js with Tailwind 4 (website, cast receiver, manager)

```css
@import 'tailwindcss';
@import '@mimeit/design-system/fonts.css';
@import '@mimeit/design-system/tokens.css';
@import '@mimeit/design-system/tailwind.css';
```

Color names follow shadcn/ui: `bg-primary`, `text-muted-foreground`, `border-border`.
Remove the app's own definitions of those names. Add `components.css` for the `mime-*` components.

### Ionic 8 (mobile)

Import after Ionic's own CSS, including `palettes/dark.class.css`:

```scss
@import '@mimeit/design-system/fonts.css';
@import '@mimeit/design-system/tokens.css';
@import '@mimeit/design-system/components.css';
@import '@mimeit/design-system/ionic.css';
```

### Unity

In `Packages/manifest.json`:

```json
"com.mimeit.design": "https://github.com/tarekelbachir/mimeit-design-system.git?path=/dist/unity#v0.1.0"
```

Use `MimeColors.Light.Action` in C#, or `MimeTokens.uss` in UI Toolkit. Bangers is not in the Unity package.

### TypeScript

```ts
import { tokens } from '@mimeit/design-system';
tokens.color.dark.action; // "#f7c948"
```

## Dark theme

Put one of these on `<html>`: `data-theme="dark"`, `class="dark"` or `class="ion-palette-dark"`.

## Change the design

1. Edit `tokens/design-tokens.json` or `css/`.
2. Run `npm run check`, then `npm run build`. Commit `dist/` too: apps install it straight from git.
3. Bump `version` and tag it `vX.Y.Z`.

| Bump | When |
| --- | --- |
| Patch | A value changes slightly |
| Minor | A role, token or component is added |
| Major | Something is renamed or removed, or the look changes visibly |

## Rules

- Everything public starts with `mime-`, so it cannot collide with app code.
- Apps use roles (`action`, `text-accent`), never raw colors.
- Product-specific UI stays in its app. It moves here once a second app needs it.

## License note

Bangers is licensed under the [SIL Open Font License 1.1](https://scripts.sil.org/OFL).
Add a copy of the license next to the font before distributing it publicly.
