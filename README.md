A party game staged as a paper theatre. One stage, cut out of warm stock with thick ink lines: things hang from the flies or stand on the boards, and a curtain opens and closes with the game. The phone is passed around a room, so the one thing that matters on each view must be readable from two metres away.

**Give each view one loud thing** (a name, a word or a score) and keep everything else quiet. **Never draw a header or a footer**: hang it, or stand it on the floor.

`Theatre` is the whole app, playable. Start there, then read the component you build.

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
- `mime-color-sky`, `mime-color-floor`, `mime-color-cloth`, `mime-color-cloth-ray`: the set (sky, boards, backcloth). Scenery only: never a button, a card or a text.
- `mime-color-wave`: elapsed time on the website and the Cast screen. In the app the curtain tells the time.
- `--mime-ink` and `--mime-paper` (set in `bundle.css`) are the ink and the paper of whatever is an object of the theatre: curtain, puppet, podium, stamps. They do not change with the theme.

Keep text at 4.5:1 or more on its ground, focus rings and control outlines at 3:1 or more, in both themes. Every pair the roles name passes today.

## Themes

Light is the default. Dark applies when `<html>` has `data-theme="dark"`, `class="dark"` or `class="ion-palette-dark"`. In dark, surfaces turn to night navy, text roles lighten (`text-accent` becomes `#ffa27f`), the edges darken to a shade of their fill, and `focus` turns mustard. On stage night falls: the sky goes deep teal, the sun leaves for the moon, the windows light up. The curtain, the valance and the mime keep their colours. Two more themes, `classic` and `classic-dark`, keep the 0.1.0 palette (yellow, orange, mint, red, plum ink) for comparison. The fills (`action`, `energy`, `success`, `danger`) keep their values.

## Typography

- **Bangers** (`--font-display`) is for names, words, scores, titles and buttons, always uppercase, weight 900, tracking 0.04em (0.06em on buttons). Never set sentences in it. Use the class `.mime-display`.
- **The system font** (`--font-body`) is for everything else: it covers every language, respects the platform and costs nothing to load.
- Bangers headings (`.mime-title`, `.mime-headline`, `.mime-stage-name`, `.mime-word`) carry a double-ink misprint: a hard `mime-color-misprint` shadow offset `mime-punch-ink`. It is decoration; the text alone meets contrast.
- Use only the named sizes, one role each: `mime-text-headline`, `mime-text-title`, `mime-text-button`, `mime-text-lead`, `mime-text-body`, `mime-text-caption`.
- `mime-text-word` (the word to mime) and `mime-text-stage` (the next player's name) are fluid: they follow the width of `.mime-stage` (container units), not the device. Never replace them with fixed sizes.
- Never set a font size on `html`: text follows the user's own size setting.
- Bangers is Latin only. Russian, Arabic, Japanese, Korean and Chinese fall back to the heaviest system font.

## Layout

**One stage.** Every view shares the same set, from back to front: sky, paper town, boards (`mime-floor`, about a third of the height), curtain, what hangs, valance. See `Theatre`.

- **From the flies** (top, on strings): `Token`s for commands, one `HangingBoard` for the title, posters, sheets. Changing view pulls them up and lowers the next ones.
- **On the boards** (bottom): the main button, centred, within thumb reach. It never leaves: only its label changes. A secondary action is a plain button under it.
- **In front of everything**: one `Programme` for whatever one consults.
- Preparation views are stops along one street; moving on slides the camera sideways.

**Orientation is forced on phones** (shorter side under 600 px), to the one each view reads best in, and only turns behind the closed curtain (`OrientationCue`). Tablets and computers are never forced: every view works both ways.

| View | Phone | Curtain |
| --- | --- | --- |
| Launch | portrait | closed |
| Home | portrait | frames the stage (0.13) |
| Modes, tutorial, players, set-up, cast | portrait | open (0.05) |
| Loading | either | closed |
| "You're up", countdown | landscape | closed |
| Choose, guess | landscape | the clock: closes with the time |
| End of turn | landscape | closed |
| Results | portrait | frames the stage (0.13) |

- Only the content of a sheet scrolls, never the stage.
- Take every gap and padding from `mime-space-1` … `mime-space-12`.
- Make every tap target at least `mime-size-tap` (3rem) in both directions; large buttons, fields and player rows use `mime-size-tap-lg`.
- Add safe-area insets in the app shell, not in components. In landscape the notch is on a side: tokens and cards keep clear of both.
- Outside the app (website, Cast screen), `Stage` and `Backdrop` give a full-screen surface without the theatre.

## Depth and shape

Depth is print, not light: a hard, unblurred shadow offset down and to the right (`mime-punch-md`, `mime-punch-lg` for large buttons and stage blocks) with a thick outline (`mime-stroke-line`). On a control the two together mean "button", so anything pressable as a main action has both. On press the block travels its full depth into its shadow, the shadow closes, and it springs back on release.

- `mime-radius-control` for buttons and stickers, `mime-radius-card` for cards, `mime-radius-pill` for badges, chips, fields, player rows and segmented choices.
- Main buttons tilt by `mime-tilt-button`, value stickers by `mime-tilt-sticker`, and ranking rows lean alternately by `mime-tilt-row`. Plain and disabled buttons stay straight.

## Motion

Motion explains the game: entrances, presses, a change of scene and time running out. Everything moves the way paper props can: lowered, pulled up, slid, turned on a pin. Nothing drifts in the background.

- `mime-motion-fast` for presses, `mime-motion-base` for state changes, `mime-motion-slow` for poses and entrances.
- `mime-motion-fly` for anything lowered or pulled up between two views, staggered by about 50 ms. What both views share stays still.
- `mime-motion-scene` for the curtain and for what travels with it (the logo, from the launch screen to the home).
- State changes use `mime-ease-spring`; names, scores, stamps and a button springing back use `mime-ease-pop`, a small overshoot.
- The curtain closes for two reasons only: the phone changes hands, or the game is being dealt (cards are shuffled in front of it).
- With reduced motion, views change without travelling, the curtain is closed or open, and the clock is a number only.

## Components

Use the `mime-*` classes in `components/bundle.css` before building anything new. Product-specific UI stays in its app until a second app needs it.

- **Theatre**: `Theatre`, `Curtain`, `Token`, `HangingBoard`, `Puppet`, `Programme`, `Stamp`, `OrientationCue`.
- **Setup**: `Poster`, `TutorialStep`, `PlayerList`, `Stepper`, `CastPrompt`. **Game**: `HandOver`, `Countdown`, `Ticket`, `WordCard`, `GuessGrid`, `TurnTimer`, `TurnSummary`. **Results**: `Podium`, `Ranking`, `SouvenirCard`. **Settings**: `SettingsRow`, `LocaleMenu`.
- The rest (buttons, cards, fields, switches…) are the printed blocks these are made of.
- Whatever hangs shows its strings (`mime-strings`, `mime-hang`).
- Button heights are minimums. Use a plain button for secondary and per-row actions.
- Outline fields and choices with `mime-color-outline-control`, not `mime-color-outline`.
- Design the loading, empty and error content of every list with `.mime-notice`.
- Prefix every public class and variable with `mime-`, so it cannot collide with app code.

## Iconography

Icons are Ionicons 7, the set the app loads through `ion-icon` (`assets/Icons/`, MIT). Inline them so they take `currentColor`; size them with `.mime-icon` (1.5rem) or `.mime-icon--sm` (1.25rem). Outline icons in settings rows, chips and tiles; filled ones (`settings`, `checkmark-circle`, `close-circle`) inside buttons. The cast icon is `cast.svg`. Every icon-only button has an `aria-label`.

Languages are shown by their round flag (`assets/Flags/`, `.mime-flag`), beside a player's name and in the language menu. No emoji: places are numbers in badges, facts are icons in chips.

The wordmark is `assets/Logos/logo.svg`, one ink (`currentColor`); the app also ships `app-logo.svg` and the wide `logo-inline.svg`. The app's only character is the articulated mime (`Puppet`): it plays the tutorial, the hand-over and the podium. Game modes have cut-out drawings (`Poster`). The illustrations of the former app (`assets/Illustrations/`) stay for the website and the store.

## Sound

The app plays `ding.mp3` (found), `whistle.mp3` (CC0, Freesound), `timer.mp3` and a ticking loop for the last seconds, and `soundtrack.mp3` outside games, from `apps/mobile/src/assets/sounds/`. Music and effects each have an on/off and a volume in Settings. Sound never carries meaning alone: every cue has a visual twin.

## In apps

Tailwind apps use shadcn/ui names mapped to the roles: `primary` = `action`, `secondary` = `energy`, `destructive` = `danger`, `muted` and `accent` = `surface-sunken` (not `text-accent`), `border`, `input` = `outline-control`, `ring` = `focus`, `rounded-md` = `mime-radius-control`, `rounded-lg` = `mime-radius-card`. Ionic maps `primary`/`warning` to yellow, `secondary`/`tertiary` to orange. Unity reads `MimeColors.Light.Action` or `MimeTokens.uss` from the 1.0.0 package; for the theatre, take the values from `tokens.json`.

## Don'ts

- No raw colour values in apps or components.
- No glass, blurred orbs, particles or gradient text: they tint content, cost contrast and look generic.
- No gradients on buttons: flat fills keep the print look.
- No hues beyond mustard, tomato, teal and raspberry.
- No header bar, no footer bar, no tab bar, no full-width panel: they cut the stage and break the passage from one view to the next.
- No second sheet over a sheet, no card that floats without strings.
- No turning of the phone in the open: only behind the closed curtain.
- Haptics and the shop's artwork are not designed yet: don't derive them from these rules.

## Intentional additions

- The paper theatre (27 December 2026): one stage, hanging props, the curtain as threshold and clock, forced orientation, the articulated mime. It redraws every view of the Unity app (tarekelbachir/mimeit-monorepo@40cbcd5); the app itself does not have it yet. Tokens added: `mime-color-sky`, `mime-color-floor`, `mime-color-cloth`, `mime-color-cloth-ray`, `mime-motion-fly`, `mime-motion-scene`.
- Removed with it, because the stage does their job: `HomeScene`, `HomeSceneDepth` (→ `Theatre`), `PageBar`, `PageHeader` (→ `Token`, `HangingBoard`), `RoundHeader` (→ `HandOver`), `TeamScore` (→ `GuessGrid`), `TeamCard` (→ `PlayerList`), `GameMode` (→ `Poster`), `WinnerCard`, `TeamRanking` (→ `Podium`, `Ranking`).
- `Backdrop` (rays, cut-outs): gives screens depth without motion behind text.
- A louder print look: deeper shadows (`mime-punch-md` 0.375rem, new `mime-punch-lg`), thicker lines (`mime-stroke-line` 0.1875rem), stronger tilts (`mime-tilt-button` −1.5deg, `mime-tilt-sticker` −4deg, new `mime-tilt-row`), a bigger `mime-text-headline` (3rem), the double-ink misprint (`mime-color-misprint`, `mime-punch-ink`), and a full-depth press with `mime-ease-pop`.
- The Rétro palette replaces the 0.1.0 colours in Light and Dark; the old ones stay as the `classic` themes.
- Kept from the first mobile app (`apps/mobile`, tarekelbachir/mimeit-monorepo@4550b69): `Select`, `Switch`, its icons, flags and logos. Its gradients, floating orbs, glass cards and emoji are retired.

## Not synced

Up to its tag `v1.0.0`, `tarekelbachir/mimeit-design-system` was an npm package (`@mimeit/design-system`) with a raw palette (`color.yellow.500` …) and adapters for Tailwind, Ionic, Unity and TypeScript. The repository is now an export of this design system: the adapters stop at that tag and do not know the theatre tokens. Components are plain CSS with static previews; there is no JavaScript library to build. Bangers ships under the SIL Open Font License 1.1, whose text is not included yet.
