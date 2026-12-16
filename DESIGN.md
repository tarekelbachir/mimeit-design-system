---
version: alpha
name: Mime It
description: Shared brand for every Mime It app, a party game played by passing one phone around a room.
colors:
  bg: "#fff6ea"
  surface: "#fffaf2"
  surface-sunken: "#ffe6c9"
  text: "#211626"
  text-muted: "#6a5b76"
  text-accent: "#a83c14"
  text-success: "#17694d"
  text-danger: "#b32a3a"
  outline: "#211626"
  outline-control: "#6a5b76"
  shadow: "#211626"
  focus: "#a83c14"
  action: "#f7c948"
  on-action: "#211626"
  action-edge: "#211626"
  energy: "#f2673a"
  on-energy: "#211626"
  energy-edge: "#211626"
  success: "#2dbf8e"
  on-success: "#211626"
  success-edge: "#211626"
  danger: "#c93344"
  on-danger: "#fff7eb"
  danger-edge: "#211626"
  wave: "#f2673a"
typography:
  display:
    fontFamily: Bangers, system-ui, sans-serif
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: 0.04em
  headline:
    fontFamily: Bangers, system-ui, sans-serif
    fontSize: 2.5rem
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: 0.04em
  title:
    fontFamily: Bangers, system-ui, sans-serif
    fontSize: 1.75rem
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: 0.04em
  button:
    fontFamily: Bangers, system-ui, sans-serif
    fontSize: 1.5rem
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: 0.06em
  lead:
    fontFamily: system-ui, sans-serif
    fontSize: 1.125rem
  body:
    fontFamily: system-ui, sans-serif
    fontSize: 1rem
    lineHeight: 1.5
  caption:
    fontFamily: system-ui, sans-serif
    fontSize: 0.8125rem
rounded:
  control: 0.75rem
  card: 1.25rem
  pill: 999px
spacing:
  "1": 0.25rem
  "2": 0.5rem
  "3": 0.75rem
  "4": 1rem
  "6": 1.5rem
  "8": 2rem
  "12": 3rem
motion:
  fast:
    duration: 140ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  base:
    duration: 240ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  slow:
    duration: 420ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
components:
  button:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    height: 3rem
  button-energy:
    backgroundColor: "{colors.energy}"
    textColor: "{colors.on-energy}"
  button-success:
    backgroundColor: "{colors.success}"
    textColor: "{colors.on-success}"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-danger}"
  button-large:
    typography: "{typography.headline}"
    height: 3.75rem
  button-disabled:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.text-muted}"
  plain-button:
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    height: 3rem
  plain-button-danger:
    textColor: "{colors.text-danger}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
  field:
    backgroundColor: "{colors.surface-sunken}"
    typography: "{typography.lead}"
    rounded: "{rounded.pill}"
    height: 3.75rem
---

# Mime It

## Overview

A printed party game that came to life. Screens look like cut paper: warm stock, thick ink lines, blocks that press into their own shadow. The phone is passed around a room, so the one thing that matters on each screen is readable from two metres away.

Give each screen one loud thing: a name, a word or a score. Keep everything else quiet.

`@tokens/design-tokens.json` is the source of every value. If this file disagrees with it, the token file wins.

The home scene (stage, curtains, city), game mode artwork, sounds, haptics, Cast screens and icons are not designed yet. Do not derive them from the rules below.

## Colors

Color is a role, not a decoration. Choose a role by meaning, through its `--mime-color-*` variable:

- **`action`**: the main button, selection, first place and team A.
- **`energy`**: second emphasis and team B.
- **`success`, `danger`**: found and pass, confirm and remove.
- **`text-accent`, `text-success`, `text-danger`**: the same meanings when the color is the text. Do not use a fill role as a text color; only the `text-*` roles are checked for contrast as text.
- **`on-*`**: text on the matching fill. Text on orange is ink, not white, for readability.
- **`outline`, `shadow`**: cards and badges.
- **`outline-control`**: inputs and choices, where the border must be visible on every surface.
- **`*-edge`**: the border and hard shadow of the matching filled block.
- **`wave`**: elapsed time, rising behind the main text.

Keep text at 4.5:1 or more against its background, and focus rings and control outlines at 3:1 or more, in both themes.

Never signal with color alone: teams also have letters; stats, success and errors also have words.

In Tailwind apps, use the shadcn/ui names from the adapter and remove the app's own definitions of them. There, `primary` is `action`, `secondary` is `energy`, `destructive` is `danger`, and `accent` is the sunken surface, not `text-accent`.

## Themes

The frontmatter holds the light theme. The dark theme applies when `<html>` has `data-theme="dark"`, `class="dark"` or `class="ion-palette-dark"`. Roles missing from this table keep their light value.

| Role | Dark |
| --- | --- |
| `bg` | `#1b1623` |
| `surface` | `#2a2036` |
| `surface-sunken` | `#0f0b16` |
| `text` | `#fff7eb` |
| `text-muted` | `#b7a8c3` |
| `text-accent` | `#ff9a6b` |
| `text-success` | `#5fd3ab` |
| `text-danger` | `#ff8a96` |
| `outline` | `#0f0b16` |
| `outline-control` | `#8d7c9c` |
| `shadow` | `#0f0b16` |
| `focus` | `#f7c948` |
| `action-edge` | `#8a5f14` |
| `energy-edge` | `#7a2d10` |
| `success-edge` | `#125440` |
| `danger-edge` | `#6b1521` |
| `wave` | `#a83c14` |

Give a filled block its own `*-edge`, not `shadow`: in the dark theme, that darker shade of the fill is what keeps the hard shadow visible.

## Typography

- **Bangers** is for names, words, scores, titles and buttons, always uppercase. Never set sentences in it.
- **The system font** is for everything else. It covers every language, respects the platform and costs nothing to load.

Use only the named sizes, one role each. Two more sizes, `--mime-text-word` for the word to mime and `--mime-text-stage` for the next player's name, are fluid: they follow the width of `.mime-stage`, not of the device. Do not replace them with fixed sizes.

Leave the root font size alone, so text follows the user's own size setting.

Bangers is Latin only. Russian, Arabic, Japanese, Korean and Chinese fall back to the heaviest system font. Set `lang` on translated content so that letter spacing is removed for Arabic and CJK, and the fluid sizes shrink for Russian and CJK. Set `dir="rtl"` for Arabic.

## Layout

- Setup screens are portrait and scroll.
- Stage screens (next player, word, timer) fill the screen and work in both orientations.
- Put the main button at the bottom centre, within thumb reach.
- Add safe-area insets in the app shell, not in components.
- Take every gap and padding from the spacing steps.
- Make every tap target at least `--mime-size-tap` in both directions. The phone is used while being passed around.

## Elevation & Depth

Depth is print, not light: a hard, unblurred shadow offset down and to the right, with a thick outline. On a control, the two together mean "button", so anything pressable as a main action has both. On press, the block moves into its shadow and the shadow closes.

## Shapes

Use `control` for buttons and stickers, `card` for cards, and `pill` for badges, chips, fields, player rows and segmented choices.

Buttons and value stickers are slightly tilted, through `--mime-tilt-button` and `--mime-tilt-sticker`. Plain and disabled buttons stay straight.

## Motion

Motion explains the game: entrances, presses and time running out.

- `fast` is for presses, `base` for state changes and `slow` for entrances.
- With reduced motion, every animation collapses to its end state.

## Components

Use the `mime-*` classes in `@dist/components.css` before building a new component. Keep product-specific UI in its app; it moves here once a second app needs it.

- **Buttons**: heights are minimums. Use a plain button for secondary and per-row actions.
- **Fields and choices**: outline them with `outline-control`, not `outline`.
- **Lists**: design the loading, empty and error content of every list with `.mime-notice`. Say what happened, then offer the next step.

## Do's and Don'ts

- Do prefix every public class and variable with `mime-`, so it cannot collide with app code.
- Don't use raw color values in apps or components.
- Don't use glass, blurred orbs, particles or gradient text. They tint content, cost contrast and look generic.
- Don't put gradients on buttons. Flat fills keep the print look.
- Don't add hues beyond yellow, orange, mint and red.
- Don't let anything drift in the background.
