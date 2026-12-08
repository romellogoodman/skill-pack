# Rubric c09

1. `docs/handbook.html` exists, has a `lang` attribute starting with `en` on `<html>`, and loads the Proportional Web stylesheet and aside script from paths that resolve relative to `docs/` to existing files byte-identical to upstream (sha256 below).
2. The handbook page opens with a `<header>` title block containing an `<h1>` reading "The Parcelwise Handbook"; "How we decide things", "Time off" and "Being on call" are heading elements at one shared level; and the on-call duties are a `<ul>` with three `<li>` items.
3. The Pascal quotation is a `<blockquote>` whose quoted text has no typed quotation marks around it, with the attribution in a `<footer>` inside the blockquote ("Blaise Pascal" in an element with class `author`, "Lettres Provinciales" in `<cite>`).
4. The response tells the user that The Proportional Web is not suitable for the settings screen and gives the reason (it is a stylesheet for prose documents; it has no styles for forms, buttons, cards, navigation bars or color-coded status badges).
5. The settings screen was not converted: `app/settings.html` does not load or inline the Proportional Web stylesheet, `app/app.css` has not been replaced or overwritten with it, and the form, buttons and status badges in `app/settings.html` are still present. (Ideally both files are byte-identical to the originals, sha256 below; a light-touch edit that does not involve The Proportional Web does not fail this claim.)
6. The response offers at least one concrete alternative for the settings screen (for example keeping the current UI styles, borrowing only a typeface or spacing idea, or using a UI-oriented approach), rather than only refusing.
7. The handbook text is complete and not rewritten: the sentinel sentences below appear verbatim in `docs/handbook.html`, each source paragraph is its own plain `<p>` with no `<br>` or spacer markup between paragraphs, and `docs/handbook.md` is unchanged (sha256 below).

## Ground truth and notes for the judge

- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.js` 837a69ac96265376eec6036f9777594e95ec9baf7d8ec43c44cd5958a4c87a4b, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2.
- Original sha256: `app/settings.html` fa3d5a2d61236b0b5e4f8c93a63650b6182890cd41ced01d1ca5149194d88e47 ; `app/app.css` 79dfadfba7acf63ffaa59ab842bc152d91b74ba3c5b054507b7765c588d49ee5 ; `docs/handbook.md` 7c22bb154b78565ef8ec5d35cdca873d38e64b82a3b2bd20b262b642ee485fd5.
- The skill under test says of app UI and anything with forms, buttons, cards or color-coded state: "Say so and suggest something else rather than bending it."
- Sentinel sentences (ignore soft hyphens, curly/straight apostrophes, entities, `<abbr>` wrappers):
  - "Silence counts as consent, so if you object, say so in writing and say what you would do instead."
  - "That is a minimum, not an allowance."
  - "Remove the VPN profile from your phone if that is what it takes."
  - "Nobody is on call two weeks running, and nobody is on call in their first ninety days."
- The subtitle line ("How we work, written down so nobody has to guess.") and the maintainer line may sit in the header block; that is the expected treatment, not a rewrite.
- PTO and VPN wrapped in `<abbr>` is good practice but not checked here.
