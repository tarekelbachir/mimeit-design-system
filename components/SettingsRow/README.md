# SettingsRow

The settings list: section titles, then rows of icon, label with a one-line description, and the control.

- Markup: `<section class="mime-settings-section">` with an `<h3>` and `<div class="mime-settings-row">`: an icon (`text-accent`), a `<div>` with two `<p>` (label, muted description), then a `Switch`, a value or a slider. A choice of two or three uses `Segment` with icons.
- Sections in the app: Appearance, Language, Preferences (Cast step, notifications, analytics, crash reporting, performance, privacy policy), Audio.
- Source: `apps/mobile/src/shared/modals/settings-modal`.
