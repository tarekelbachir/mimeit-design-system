# Theatre

The whole app as one paper stage, playable from the launch screen to the podium: the reference for every view, transition and layout.

- **One stage, no header, no footer.** Commands hang from the flies as `Token`s, titles as `HangingBoard`s; the main button stands on the floor and never leaves it. A thin valance is the only fixed edge.
- **The street.** Home, modes, tutorial, players, set-up and cast are stops along one paper street: moving on slides the camera sideways with parallax, the old view is pulled up and the next one lowered. Two rows of houses, the sun or the moon and the floor move at different speeds (three.js planes when WebGL is there, flat layers otherwise).
- **The curtain is the threshold and the clock** (`Curtain`). It closes to hand the phone over, opens when the turn starts, and closes again with the time.
- **The programme** (`Programme`) is the one sheet for everything one consults: settings, rules, languages, ranking, evening, souvenir, shop, questions.
- **Orientation is forced on phones**, never on tablets or computers. Portrait: launch, home, modes, tutorial, players, set-up, cast, results. Landscape: "You're up", countdown, choose, guess, end of turn. The turn happens only behind the closed curtain (`OrientationCue`).
- Views, in order: splash → home → modes → (tutorial, first game) → players → set-up → cast → loading → next → choose ⇄ guess → over → next … → results.
- The preview carries English, French and Arabic. The full version (12 languages, its sources and the screen specifications for Unity) is in `prototype/` of tarekelbachir/mimeit-unity.
- Texts, modes and rules come from the Unity app (tarekelbachir/mimeit-monorepo@40cbcd5). Game mechanics are those of the app; only the staging is new.
