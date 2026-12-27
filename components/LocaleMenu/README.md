# LocaleMenu

The language menu: each language in its own name, with its flag; the current one is filled.

- Markup: `<ul class="mime-locale-menu">` of `<li><button>` holding `<img class="mime-flag mime-flag--sm">` and the name in its own language (`lang` set). The current one has `aria-current="true"`.
- It is a page of the `Programme`, opened by the flag token of the home view, by the Language line of the settings, or by a player's flag in the cast list (it then sets the language of that player's words). Flags: `assets/Flags/` (12 languages, incl. `ar-MA` and `no-NO`).
- As many columns as fit, 12.5rem each. Choosing closes the sheet and the stage changes language in place.
