# TurnSummary

The combinations of a turn: subject over action, each marked found, lost or not reached.

- Markup: `<ul class="mime-summary">`, one `<li>` per combination with `mime-summary__subject` and `mime-summary__action`. Add `data-state="found"` (check icon, `text-success`) or `data-state="lost"` (close icon, `text-danger`); no state means not reached.
- The state always has its icon: colour never carries it alone.
- Source: `apps/mobile/src/app/choose-combination`.
