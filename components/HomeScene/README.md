# HomeScene

The home screen: a paper theatre in three bands (the pelmet with the logo, the stage where a mime puppet acts, the apron with the tagline and Play).

- **Pelmet** (`.pelmet`): `energy` with `on-energy` icons, the logo in the centre (`assets/Logos/logo.svg`, inlined so it takes `currentColor`), language and theme on the start side, settings and rules on the end side, all `mime-plain-button`. Its bottom edge is a row of scallops with a hard ink shadow.
- **Stage** (`.stage`): a sky in `success` (`success-edge` in dark) behind two rows of cut-paper city (`surface-sunken` behind, `surface` in front, windows in `energy`, `action` in dark), a sun that becomes a moon in dark, and the puppet: paper and ink, red beret and shoes, pinned joints in `action`. Tapping the puppet reveals the mimed object in dashed outline; tapping again plays the next mime (box, umbrella, rope, violin).
- **Curtains** (`.curtain`): `danger` cloth with ink folds. They are closed at load, open after a beat while the puppet comes to life, and close again over the stage when Play is pressed, to show the game-mode chooser on the red cloth.
- **Apron** (`.apron`): `bg`, a floor strip in `surface-sunken`, the tagline in `mime-title` and `mime-button mime-button--large` for Play.
- Scene colours are aliases of the roles (`--ink`, `--paper`, `--sky`, `--flat-back`, `--flat-front`, `--pane`, `--floor`, `--line`), so the artwork stays on the palette in both themes.
- Copy comes from the app's translations (12 languages); Arabic flips to right-to-left.
- Motion is the curtain (`mime-motion-slow` × 2) and the puppet's joints; with reduced motion the scene appears in place.
- Landscape and short screens compact the pelmet and the apron.

Optional depth: `HomeSceneDepth` is this scene with the city rows in three.js parallax.

Source: `prototypes/home-scene.html` in `@mimeit/design-system`; the settings, rules and game-mode screens behind it already exist in the app.
