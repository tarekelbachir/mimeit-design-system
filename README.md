A printed party game that came to life. Screens look like cut paper: warm stock, thick ink lines, blocks that press into their own shadow. The phone is passed around a room, so the one thing that matters on each screen must be readable from two metres away.

**Give each screen one loud thing** (a name, a word or a score) and keep everything else quiet.

## Content

- Write short, plain sentences in the second person: "You're up", "Round 1 of 3", "Seconds per turn".
- Buttons are one verb or one word: **Start**, **Next**, **Found**, **Pass**, **Shuffle**, **Try again**. Set them in sentence case in the source; Bangers' CSS (`text-transform: uppercase`) does the capitals.
- Errors say what happened, then the next step: "Game modes didn't load. Check your connection, then try again."
- No emoji. Never signal with colour alone: teams also carry a letter (A, B), stats a word ("4 mimed", "3 guessed").
- Set `lang` on translated content and `dir="rtl"` for Arabic: letter spacing is then removed for Arabic and CJK, and the fluid sizes shrink for Russian (×0.7) and CJK (×0.85).

## Colour

Colour is a role, not a decoration. Apps use roles through `--mime-color-*`, never raw values. There are only four hues: mustard, tomato, teal and raspberry, on cream paper and navy ink (the Rétro palette).

- `mime-color-action` (yellow): the main button, selection, first place, team A.
- `mime-color-energy` (orange): second emphasis and team B.
- `mime-color-success`, `mime-color-danger`: found and pass, confirm and remove.
- `mime-color-text-accent`, `mime-color-text-success`, `mime-color-text-danger`: the same meanings when the colour is the text. Never set text in a fill role; only the `text-*` roles are checked as text.
- `mime-color-on-*`: text on the matching fill. Text on tomato is ink, not white.
- `mime-color-outline`, `mime-color-shadow`: cards and badges.
- `mime-color-outline-control`: fields and choices, where the border must show on every surface.
- `mime-color-*-edge`: the border and hard shadow of the matching filled block. Use it, not `mime-color-shadow`, on a filled block: in dark theme the darker shade of the fill keeps the shadow visible.
- `mime-color-wave`: elapsed time, rising behind the main text.

Keep text at 4.5:1 or more on its ground, focus rings and control outlines at 3:1 or more, in both themes. Every pair the roles name passes today.

## Themes

Light is the default. Dark applies when `<html>` has `data-theme="dark"`, `class="dark"` or `class="ion-palette-dark"`. In dark, surfaces turn to night navy, text roles lighten (`text-accent` becomes `#ffa27f`), the edges darken to a shade of their fill, and `focus` turns mustard. Two more themes, `classic` and `classic-dark`, keep the 0.1.0 palette (yellow, orange, mint, red, plum ink) for comparison. The fills (`action`, `energy`, `success`, `danger`) keep their values.

## Typography

- **Bangers** (`--font-display`) is for names, words, scores, titles and buttons, always uppercase, weight 900, tracking 0.04em (0.06em on buttons). Never set sentences in it. Use the class `.mime-display`.
- **The system font** (`--font-body`) is for everything else: it covers every language, respects the platform and costs nothing to load.
- Bangers headings (`.mime-title`, `.mime-headline`, `.mime-stage-name`, `.mime-word`) carry a double-ink misprint: a hard `mime-color-misprint` shadow offset `mime-punch-ink`. It is decoration; the text alone meets contrast.
- Use only the named sizes, one role each: `mime-text-headline`, `mime-text-title`, `mime-text-button`, `mime-text-lead`, `mime-text-body`, `mime-text-caption`.
- `mime-text-word` (the word to mime) and `mime-text-stage` (the next player's name) are fluid: they follow the width of `.mime-stage` (container units), not the device. Never replace them with fixed sizes.
- Never set a font size on `html`: text follows the user's own size setting.
- Bangers is Latin only. Russian, Arabic, Japanese, Korean and Chinese fall back to the heaviest system font.

## Layout

- Setup screens are portrait and scroll. Stage screens (next player, word, timer) fill the screen and work in both orientations.
- Put the main button at the bottom centre, within thumb reach.
- The "You're up" screen is a full `action` sheet (`mime-stage--turn`): the loudest screen of the game.
- Take every gap and padding from `mime-space-1` … `mime-space-12`.
- Make every tap target at least `mime-size-tap` (3rem) in both directions; large buttons, fields and player rows use `mime-size-tap-lg`.
- Add safe-area insets in the app shell, not in components.
- Give a screen depth with one `Backdrop`: `mime-backdrop--rays` behind the word to mime or a round transition, cut-outs (`mime-backdrop__cut`) on results and menus. The home screen has its own theatre (`HomeScene`). It plays its entrance, then stays still.

## Depth and shape

Depth is print, not light: a hard, unblurred shadow offset down and to the right (`mime-punch-md`, `mime-punch-lg` for large buttons and stage blocks) with a thick outline (`mime-stroke-line`). On a control the two together mean "button", so anything pressable as a main action has both. On press the block travels its full depth into its shadow, the shadow closes, and it springs back on release.

- `mime-radius-control` for buttons and stickers, `mime-radius-card` for cards, `mime-radius-pill` for badges, chips, fields, player rows and segmented choices.
- Main buttons tilt by `mime-tilt-button`, value stickers by `mime-tilt-sticker`, and ranking rows lean alternately by `mime-tilt-row`. Plain and disabled buttons stay straight.

## Motion

Motion explains the game: entrances, presses and time running out. `mime-motion-fast` for presses, `mime-motion-base` for state changes, `mime-motion-slow` for entrances. State changes use `mime-ease-spring`; entrances of names, scores and stickers, and a button springing back, use `mime-ease-pop`, a small overshoot. With reduced motion every animation collapses to its end state. Nothing drifts in the background.

## Components

Use the `mime-*` classes in `components/bundle.css` before building anything new. Product-specific UI stays in its app until a second app needs it.

- Button heights are minimums. Use a plain button for secondary and per-row actions.
- Outline fields and choices with `mime-color-outline-control`, not `mime-color-outline`.
- Design the loading, empty and error content of every list with `.mime-notice`.
- Prefix every public class and variable with `mime-`, so it cannot collide with app code.

## Iconography

Icons are Ionicons 7, the set the app loads through `ion-icon` (`assets/Icons/`, MIT). Inline them so they take `currentColor`; size them with `.mime-icon` (1.5rem) or `.mime-icon--sm` (1.25rem). Outline icons in settings rows, chips and tiles; filled ones (`settings`, `checkmark-circle`, `close-circle`) inside buttons. The cast icon is `cast.svg`. Every icon-only button has an `aria-label`.

Languages are shown by their round flag (`assets/Flags/`, `.mime-flag`), beside a player's name and in the language menu. No emoji: places are numbers in badges, facts are icons in chips.

The wordmark is `assets/Logos/logo.svg`, one ink (`currentColor`); the app also ships `app-logo.svg` and the wide `logo-inline.svg`. The tutorial illustrations are `assets/Illustrations/slide-tp-1.png` … `slide-tp-7.png`.

## Sound

The app plays `ding.mp3` (found), `whistle.mp3` (CC0, Freesound), `timer.mp3` and a ticking loop for the last seconds, and `soundtrack.mp3` outside games, from `apps/mobile/src/assets/sounds/`. Music and effects each have an on/off and a volume in Settings. Sound never carries meaning alone: every cue has a visual twin.
## In apps

Tailwind apps use shadcn/ui names mapped to the roles: `primary` = `action`, `secondary` = `energy`, `destructive` = `danger`, `muted` and `accent` = `surface-sunken` (not `text-accent`), `border`, `input` = `outline-control`, `ring` = `focus`, `rounded-md` = `mime-radius-control`, `rounded-lg` = `mime-radius-card`. Ionic maps `primary`/`warning` to yellow, `secondary`/`tertiary` to orange. Unity reads `MimeColors.Light.Action` or `MimeTokens.uss`; Bangers is not in the Unity package.

## Don'ts

- No raw colour values in apps or components.
- No glass, blurred orbs, particles or gradient text: they tint content, cost contrast and look generic.
- No gradients on buttons: flat fills keep the print look.
- No hues beyond mustard, tomato, teal and raspberry.
- Game-mode artwork and haptics are not designed yet: don't derive them from these rules. The home scene is designed: build it from `HomeScene`, never a new one.

## Intentional additions

- `Backdrop` (rays, cut-outs): gives screens depth without motion behind text.
- A louder print look: deeper shadows (`mime-punch-md` 0.375rem, new `mime-punch-lg`), thicker lines (`mime-stroke-line` 0.1875rem), stronger tilts (`mime-tilt-button` −1.5deg, `mime-tilt-sticker` −4deg, new `mime-tilt-row`), a bigger `mime-text-headline` (3rem), the double-ink misprint (`mime-color-misprint`, `mime-punch-ink`), a full-depth press with `mime-ease-pop`, and the yellow turn screen.
- The Rétro palette replaces the 0.1.0 colours in Light and Dark; the old ones stay as the `classic` themes.
- None of this is in `@mimeit/design-system` 0.1.0 yet: port it to `tokens/design-tokens.json` and `css/components.css`. The look changes visibly, so by the package's own rules it is a major version.

- The mobile app's screens (`apps/mobile`, tarekelbachir/mimeit-monorepo@4550b69) redrawn in print style: `PageBar`, `PageHeader`, `RoundHeader`, `TurnTimer`, `WordCard`, `GuessGrid`, `TeamScore`, `Countdown`, `TurnSummary`, `WinnerCard`, `TeamRanking`, `PlayerList`, `TeamCard`, `Select`, `Switch`, `SettingsRow`, `LocaleMenu`, `CastPrompt`, `GameMode`, `TutorialStep`. The app's gradients, floating orbs, glass cards and emoji are retired; its icons, flags, logos and illustrations are kept as they are. The app itself still uses its own theme (`styles/mimeit-theme.css`), not this system.

## Not synced

From `@mimeit/design-system` 0.1.0 (uploaded archive). Not brought in: the raw palette (`color.yellow.500` …), kept internal as the package does; the Tailwind, Ionic, Unity and TypeScript adapters in `dist/`. `prototypes/home-scene.html` is the `HomeScene` card, without its copy of the tokens and components. Components are the package's own CSS with static previews; there is no JavaScript library to build. Bangers ships under the SIL Open Font License 1.1, whose text is not in the package yet.
