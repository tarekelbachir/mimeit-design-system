# HomeSceneDepth

The home screen of `HomeScene` with depth: the two city rows become paper planes at their own distance in three.js, and slide when the player moves the pointer or tilts the phone.

- Everything else is `HomeScene`, unchanged: pelmet, puppet, sun and moon, floor, curtains, apron and Play stay SVG and HTML, and keep working.
- At rest it is pixel for pixel the SVG scene. The back row sits at −450, the front row at −180 (camera 1000 away, units in CSS pixels); the curtains move a little the other way, as the nearest layer.
- The rows are drawn from the scene's own paths and colours (`--flat-back`, `--flat-front`, `--pane`, `--line`), redrawn when the theme changes, and run on under the floor so no sky shows when they move.
- Nothing moves by itself: the camera follows the pointer or the phone's tilt (`deviceorientation`), and drawing stops when the hand stops. On iPhone, the app must ask for motion permission first.
- Reduced motion, or no WebGL: the page keeps the SVG `HomeScene`, with no three.js loaded.
- Loads three.js 0.160.0 from jsDelivr. Optional: use it where the extra weight is acceptable, never on the Cast receiver.
