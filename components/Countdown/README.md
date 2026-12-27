# Countdown

5, 4, 3, 2, 1 on the closed curtain, between Start and the turn.

- Markup: `mime-call__count` in the same `mime-call` as `HandOver`; everything else on it is hidden, tokens included.
- Each number pops in with `mime-ease-pop`. At zero the curtain opens and the turn starts.
- Cancel is a plain button: it goes back to "You're up" without using the turn.
