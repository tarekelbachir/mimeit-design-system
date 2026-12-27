# OrientationCue

A paper phone that turns, on the closed curtain: the cue that the app is about to change orientation.

- Markup: `<div class="mime-call"><div class="mime-turn-phone"></div></div>`. It rests at the new orientation: `rotate: -90deg` for landscape, `0deg` for portrait.
- On phones (shorter side under 600 px) each view is forced to the orientation it reads best in. **Portrait**: launch, home, modes, tutorial, players, set-up, cast, results. **Landscape**: "You're up", countdown, choose, guess, end of turn.
- The change happens only while the curtain is fully closed: close, cue, turn, new view. Never in the open, never during a turn.
- Tablets and computers are never forced: every view works in both orientations there.
- Shown at each change for a little over a second, without text. Screen readers hear the name of the next view instead.
