# TurnTimer

The seconds left on a disc hanging in the middle, while the `Curtain` closes with the time.

- Markup: `<span class="mime-hang"><p class="mime-clock" role="timer">45</p></span>` and, behind the cards, `mime-curtain--clock` with `--mime-drape` following the share of the time gone.
- Two readings of one clock: the player reads the number, the room sees the cloth. Neither is enough alone.
- `data-critical` for the last ten seconds: raspberry disc. In the last five it jumps at each second.
- It waits while the app is in the background.
- At zero the cloth meets in the middle and "Time's up!" is written on it.
