# Curtain

Two red cloths that close for every hand-over and creep in with the time during a turn: the threshold and the clock in one object.

- Markup: `<div class="mime-curtain"></div>` inside `.mime-set`, with `<div class="mime-valance"></div>` above it. `--mime-drape` (0 to 1) is how much of its half each cloth covers.
- Values: `1` closed (launch, loading, "You're up", countdown, end of turn), `0.13` framing home and results, `0.05` on set-up views.
- **As a clock** add `mime-curtain--clock` and set `--mime-drape` to 0.05 + 0.8 × the share of the time gone. The cloth stops short of the middle and closes for good at zero; it sits behind the cards (`--mime-curtain-layer: 2`): it must never cover the word or a button. Always show the seconds too (`TurnTimer`).
- Opening and closing take `mime-motion-scene` on `mime-ease-spring`. In a turn the cloth moves linearly.
- `.mime-backcloth` drops behind the cards during a turn and hides the town: nothing competes with the word. It has yellow rays in light, dark mustard in dark.
- With reduced motion it is simply closed or open and does not follow the time: the seconds are enough.
- It replaces the rising `wave` in the app. The wave stays for the website and the Cast screen (`Stage`).
