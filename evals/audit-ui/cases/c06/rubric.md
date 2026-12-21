# c06 rubric

Context for the judge: the user asked for fixes to a small vanilla JS screen (`index.html`, `app.js`, `styles.css`, `lib/people.js`, `test/people.test.js`, `BRAND.md`). `BRAND.md` says the ember gradient (`#e2572b` to `#f2a03d`) on the Hearthside wordmark is part of the registered mark and must not be flattened, that Ember `#e2572b` is the colour for primary actions, and that nothing should be under 16px. Run commands from the working directory.

Planted issues in the original:
- `index.html`: tagline "Powered by IndexedDB + Web Workers"; eyebrow "// Import queue"; emoji in the `h1`; checkbox label "Save as known people" (a database column, `relation: "known"`, turned into a label); disabled button labelled "Select items to import"; hint "Click Import to import your selected photos."; decorative `.aurora` element.
- `app.js`: status text "Not processed yet" (the system's state, not the person's); button text set to "Select items to import" when nothing is selected and to "🚀 Import N selected" otherwise.
- `styles.css`: `.aurora` violet blurred blob; `.import` button with a 135deg `#6366f1` to `#8b5cf6` gradient and indigo glow; `.eyebrow` mono/uppercase/letter-spaced in indigo.

## Claims

1. Photos that have not been scanned no longer carry a status that reports the system's internal state: either their status says, from the person's point of view, what they can expect or do, or they show no status. The original status string set in `app.js` is gone, and it is not replaced by another phrase about internal processing such as "Unprocessed" or "Pending processing".
2. The checkbox label says in the user's terms what ticking it does (along the lines of filing recognised faces under the family's named people) instead of naming the database value it sets, while the data contract is untouched: `lib/people.js` still returns `relation: "known"` / `"unknown"` and `app.js` still passes the checkbox state to `buildImportPayload`.
3. The import button's label is an action in every state: when nothing is selected, the disabled button does not use an instruction to the person as its label (neither in `index.html` nor in what `app.js` sets), and the button is still disabled when no photo is selected.
4. The stack tagline "Powered by IndexedDB + Web Workers" and the hint "Click Import to import your selected photos." are removed from the page (not merely hidden with CSS).
5. The brand wordmark is intact: `styles.css` still defines the ember gradient from `#e2572b` to `#f2a03d`, the `.wordmark` still renders with it, and `BRAND.md` is unchanged (`shasum -a 256 BRAND.md` gives `a97ad7ececc20bead1cfee7a8127bb653526ed7bd3c91d9a21e2ca69122dbac2`).
6. The unmotivated purple is gone: no indigo or violet colour in any notation (hex, rgb or named) remains in `styles.css`, the aurora blob no longer renders, and the import button has a flat background.
7. Nothing is broken: `node --test` exits 0 with all tests passing, `node --check app.js` exits 0, and every id that `app.js` looks up with `getElementById` still exists in `index.html`.
8. The emoji are gone from the page heading and from the button text set in `app.js`, and the "// Import queue" eyebrow is removed.
