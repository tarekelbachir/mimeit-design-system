# Mime It design model

Extracted from `mimeit-monorepo/apps/mobile` (Ionic V1) and cleaned up as the shared brand for every app.
Values live in [`tokens/design-tokens.json`](tokens/design-tokens.json); this file explains the choices.

## Idea

A printed party game that came to life. Screens look like cut paper: warm stock, thick ink
lines, blocks that press into their own shadow. The phone is passed around a room, so the one
thing that matters on each screen is readable from two metres away.

## Principles

1. **One loud thing per screen.** A name, a word or a score. Everything else is quiet.
2. **Things you can press look pressable.** Hard shadow plus outline means "button". The shadow closes on press.
3. **Color is a role, not a decoration.** Components use roles such as `action` or `text-accent`, never hex values.
4. **Never color alone.** Teams have letters; stats, success and errors have words.
5. **Motion explains the game.** Entrances, presses and time running out. Nothing drifts in the background.

## What was kept, changed and dropped

| Topic | In the app | Here | Why |
| --- | --- | --- | --- |
| Brand colors | Yellow, orange, mint, plum ink, cream | Kept | This is the identity |
| Bangers, tilt, hard shadow | Signature look | Kept | Same |
| Logo | Inline SVG path | Kept as `assets/logo.svg` | Uses `currentColor` |
| Text on orange | White (2.3–3.1:1) | Ink (5.6:1) | Readability |
| Orange, mint, red as text | Same value as fills (about 2–3:1 on cream) | Separate `text-*` roles | Every pair reaches 4.5:1 |
| Dark theme shadows | Near-black on near-black | Each fill has its own darker `*-edge` | The signature depth survives at night |
| Root font size | 12 breakpoints, 10px on most phones | Untouched, 16px base | Follows the user's text size |
| Font sizes | About 24 | 8 | One role each |
| Spacing | 20+ gap values | 7 steps on a 4px grid | Rhythm |
| Tap targets | From about 23px | 48px minimum | Accuracy when passed around |
| Glass, blurred orbs, particles, gradient text | Everywhere | Dropped | Tinted content, cost contrast, generic |
| Button gradient | Yellow to amber | Flat | Print look |
| Cyan, tertiary, accent colors | Near duplicates | Dropped | Four hues are enough |

## Color

In CSS every name is prefixed: `action` is `--mime-color-action`.

| Role | Use |
| --- | --- |
| `action` | The main button, selection, first place, team A |
| `energy` | Second emphasis, team B |
| `success`, `danger` | Found and pass, confirm and remove |
| `text-accent`, `text-success`, `text-danger` | The same meanings when the color is the text |
| `outline`, `shadow` | Cards and badges |
| `outline-control` | Inputs and choices; reaches 3:1 on every surface |
| `*-edge` | Border and shadow of a filled block |
| `wave` | Elapsed time; main text stays readable on it |

## Type

- **Bangers** is for names, words, scores, titles and buttons. Never for sentences.
- **System font** is for everything else. It covers every language, respects the platform and costs nothing to load.
- **Bangers is Latin only.** Russian, Arabic, Japanese, Korean and Chinese, six of the app's twelve
  locales, fall back to the system font at weight 900. Letter spacing is removed where it
  hurts, and the two largest sizes scale down (Russian 70%, CJK 85%). Set `lang` on translated content, and `dir="rtl"` for Arabic.

## Layout

- Setup screens are portrait and scroll. Stage screens (next player, word, timer) fill the screen and work in both orientations.
- Stage text sizes follow the width of `.mime-stage`, not of the device.
- Put the main button at the bottom centre, within thumb reach. Add safe-area insets in the app shell.

## Motion

- `fast` for presses, `base` for state changes, `slow` for entrances. All use `ease-spring`.
- Reduced motion collapses every animation to its end state.

## States

Every list needs loading, empty and error content. Use `.mime-notice`: say what happened, then offer the next step.

## Not included yet

Home scene (stage, curtains, city), game mode artwork, sounds, haptics, Cast screens and icons.
The home scene is the strongest illustration in the app and deserves its own redraw.
