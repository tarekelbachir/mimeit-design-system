# Programme

A sheet lowered on two strings in front of the stage: settings, rules, languages, ranking, evening, souvenir, shop and every question.

- Markup: a `<dialog>` with `mime-card mime-programme mime-strings`: `mime-programme__head` (title, close), `mime-programme__body` (the only part that scrolls), and `mime-programme__foot` when there is something to decide.
- One sheet at a time. Going deeper (Settings → Language) changes its content and turns the close button into a back arrow; it never stacks a second sheet.
- `mime-programme--small` for a question: a sentence that says what will be lost, then the action and Cancel.
- It drops in 480 ms and is pulled up in 260 ms. The stage stays visible behind a dark veil: closing lands you where you were. In a turn only "End turn" opens one, and the clock keeps running.
- Closes with the button, Escape, or a tap outside. Focus returns to the token that opened it.
