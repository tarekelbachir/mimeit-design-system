# LocaleMenu

The language menu: each language in its own name, with its flag; the current one is filled.

- Markup: `<ul class="mime-locale-menu">` of `<li><button>` holding `<img class="mime-flag mime-flag--sm">` and the name in its own language (`lang` set). The current one has `aria-current="true"`.
- Opens from the flag button in the home pelmet or the Language row of settings. Flags: `assets/Flags/` (12 languages, incl. `ar-MA` and `no-NO`).
- Source: `apps/mobile/src/shared/ui/locale-picker`.
