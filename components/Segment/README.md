# Segment

A segmented choice built on native radio buttons.

- Markup: `<fieldset class="mime-segment">` with a hidden `<legend>`, then one `<label><input type="radio" name="…"><span>Label</span></label>` per option.
- The checked option fills with `action`; the track is `surface` outlined in `outline-control`. Keyboard and screen readers work as for radios.
- With icons: put the inline icon before the label inside the `<span>`; it sits above the text (Individual / Teams, Light / Dark).
