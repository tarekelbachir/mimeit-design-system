The root of everything that carries the Mime It name. It holds what all of it shares, and nothing that only one product needs. A product takes this as its reference and makes its own design system from it, in its own technology.

## The soul

This does not change, whatever the style of the moment.

1. **Say it without words.** Show first, then name it in as few words as possible.
2. **One loud thing per view.** A name, a number, an action. Everything else keeps quiet.
3. **Made by hand.** Something is always a little off: a lean, a cut, a bounce. Never cold, never perfect.
4. **It answers the finger.** What can be pressed looks it, and moves when pressed.
5. **Everyone is in.** It reads from across the room, in any script, in light or dark, without relying on colour or movement.

Two things are always recognisable: the hand-lettered wordmark and the mime (`assets/Logos/`).

## The contract and the edition

- **The contract** is the list of token names and what each one means. Products build on it.
- **The edition** is the values behind those names. The current one is **Paper**: flat colour, thick ink lines, hard shadows, a slight lean.

A new edition can break every rule of the previous one. It changes the values, not the names, so each product takes it in, then fixes the few places that are its own. `Editions` shows the same blocks under two sets of values.

## Colour

A colour is a role. Use the role, never the value.

- `bg`, `surface`, `surface-sunken`: the ground, what lies on it, what is hollow.
- `text`, `text-muted`, `text-accent`, `text-success`, `text-danger`: the only roles for text on a ground.
- `action`: the one main action, and what is selected. `energy`: a second accent. `success`, `danger`: their meaning, nothing else.
- `on-*`: text on the matching fill.
- `outline` around surfaces and controls, `edge` around filled blocks, `focus` for the keyboard.

Text keeps 4.5:1 or more on its ground, `outline` and `focus` 3:1, in light and in dark. A new edition must pass the same test.

## Type

- **Display** (`font-display`) is for a few words: a title, a number, a button. `display-case`, `display-weight` and `display-tracking` say how it speaks.
- **Body** (`font-body`) is for everything one reads. It is the font of the system, so it covers every language.
- Five sizes: `headline`, `title`, `lead`, `body`, `caption`. Text follows the reader's own size setting.
- Bangers only has Latin letters. Other scripts fall back to the system font, in its heaviest weight.

## Shape, depth and movement

- Spacing, radius, line and shadow come from the tokens. What can be pressed stands out; what one fills in is hollow; what one reads is flat.
- `tilt` leans the main action only. `press` is how far it travels under the finger.
- `ease-spring` by default, `ease-pop` when something appears or springs back. Nothing moves without a reason, and nothing at all with reduced motion.
- `size-tap` is the smallest target for a finger. A dense tool used with a mouse may go down to 2.25rem.

## Words

Short, plain, spoken to one person. A button is a verb. An error says what happened, then what to do. No emoji.

## Making a product's design system

1. **Take the tokens.** `tokens.json` is the source, `tokens.css` the same thing for the web. Translate them once, by script, into the format of the platform. One rem is 16 units. Note the version taken.
2. **Map the roles to the platform's own theme**, so that its native components already look right.
3. **Rebuild the blocks it needs** with the platform's own tools. Each page of `components/` gives the recipe in tokens; `bundle.css` is that recipe for the web, not a library to impose elsewhere.
4. **Add what is its own**, at home: its screens, its icons, its artwork, its extra tokens, under its own prefix.
5. **Never change a root value locally.** If a product needs another one, it adds a token of its own. If two products need the same thing, it may come up here.

When a new version comes out: take the tokens again, look at every view, fix what is specific.

## What belongs here

Only what every product needs, whatever it is and whatever it is built with. If a name mentions a screen, a feature or a technology, it belongs to a product.

| Change | Version |
| --- | --- |
| A value moves, a new edition | minor |
| A role is added | minor |
| A role is renamed, removed or changes meaning | major |
