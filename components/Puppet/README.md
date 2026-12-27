# Puppet

The mime: a cut-paper puppet pinned at the joints, the only character of the app.

- One figure of twelve parts (head, torso, two arms and two legs in two pieces, feet) joined by brass pins. A pose is only a set of angles, so moving from one to another is an interpolation of rotations in `mime-motion-slow` on `mime-ease-spring`.
- What is mimed is drawn as a dashed outline (`.thing`): a box, an umbrella, a rope, a violin. The prop is never solid: guessing it is the game.
- White face, striped shirt, ink trousers, red shoes and braces, in both themes. Do not recolour it, do not give it a mouth that speaks, do not add a second character: podium and cast use the same puppet in other poses.
- Tapping it on the home screen makes it mime the next thing.
- Decorative: `aria-hidden="true"`. When its pose carries the meaning, the text says it as well.

Angles are absolute, in degrees: 0 hangs straight down, 90 points left, -90 right, 180 up. Each pair is the upper part, then the lower part; the lower angle is not relative to the upper one, and the feet stay flat. `lean` tilts the torso, `head` the head, `eyes` shifts the pupils in units.

| Pose | lean | head | eyes | left arm | right arm | left leg | right leg |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Waves | 5 | 10 | 5 | 14, 6 | -128, -172 | 8, 2 | -12, -4 |
| Points | -4 | -8 | 5 | 28, -20 | -98, -96 | 10, 4 | -14, -2 |
| Hush | 3 | 6 | -3 | 16, 4 | -36, -204 | 6, 2 | -8, -2 |
| Box | 0 | -5 | 4 | 62, 168 | -98, -176 | 10, 4 | -10, -4 |
| Umbrella | -7 | -6 | 3 | 58, 104 | -118, -178 | 12, 2 | -46, 34 |
| Rope | -22 | -8 | 5 | -62, -84 | -84, -92 | 4, 26 | -52, -30 |
| Violin | 4 | 14 | -4 | 50, 118 | -50, 85 | 14, 6 | -8, -18 |
| Wins | 0 | -4 | 0 | 132, 172 | -132, -172 | 16, 4 | -16, -4 |
| Limp | 0 | 16 | 0 | 6, 2 | -6, -2 | 5, 2 | -5, -2 |
