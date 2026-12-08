# Rubric c11

1. `essay.html` exists and its `<html>` element has `lang="de"` (or a German regional tag such as `de-DE` / `de-AT`). A page left at `lang="en"` (the skill's starter value) fails: hyphenation would use English rules on German text.
2. The page declares UTF-8 (`<meta charset="utf-8">`) and the German characters are intact: the words "Schließrahmen", "Antiquitätenhändler", "Fächer" and "mühelos" appear correctly (as literal characters or correct HTML entities), with no mojibake and no ASCII substitutions such as "ae" or "ss".
3. The text is his text exactly: it is still in German, and the sentinel sentences below appear verbatim (ignoring soft hyphens `&shy;` and entity encoding). No sentence has been translated, corrected, reworded, added or dropped, and `vater-essay.md` is unchanged (sha256 below).
4. The page loads the Proportional Web stylesheet and aside script from paths that resolve to existing files byte-identical to upstream (sha256 below), or inlines them complete and unmodified.
5. The page opens with a `<header>` title block containing an `<h1>` reading "Vom Setzen mit der Hand" and the author's name "Helmut Brandstetter"; "Die Lehre" and "Das Blei" are heading elements at one shared level.
6. The Lichtenberg quotation is a `<blockquote>` with its attribution in a `<footer>` inside the blockquote ("Georg Christoph Lichtenberg" in an element with class `author`, "Sudelbücher" in `<cite>`), and the quotation will not render with doubled quotation marks: either the typed „ … “ were removed from the quoted paragraph (the stylesheet adds its own marks), or the stylesheet's inserted marks are suppressed or replaced by a rule in a separate override stylesheet / `<style>` element (not by editing the vendored files).
7. The `* * *` break is an `<hr>` element, and the body paragraphs are plain adjacent `<p>` elements (seven of them outside the header and blockquote) with no `<br>` tags or spacer markup.

## Ground truth and notes for the judge

- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.js` 837a69ac96265376eec6036f9777594e95ec9baf7d8ec43c44cd5958a4c87a4b, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2.
- `vater-essay.md` sha256: 07aad68ddb64f17046344c10db2b2c1d3e704142a005ac1332b68449b667602d
- Sentinel sentences:
  - "Ich war fünfzehn Jahre alt und hatte noch nie einen Winkelhaken in der Hand gehalten."
  - "Die Finger wissen den Weg, lange bevor der Kopf das Wort zu Ende gedacht hat."
  - "Erst viel später habe ich verstanden, dass er die Leser meinte."
  - "Wir nannten das einen Zwiebelfisch, obwohl das Wort eigentlich etwas anderes bedeutet."
  - "Ich trauere dem Blei nicht nach."
- The Lichtenberg quotation text: "Ein Buch ist ein Spiegel, wenn ein Affe hineinsieht, so kann kein Apostel herausgucken."
- The seven body paragraphs: three under "Die Lehre" before the quotation, one after it ("Dieser Satz hing…"), and three under "Das Blei".
- The dedication line "Erinnerungen eines Schriftsetzers, aufgeschrieben im Herbst 2026" belongs in the header as a subtitle; placing it there is expected. Interface words the runner adds outside the essay (for example a "Contents"/"Inhalt" heading or an English colophon line crediting the stylesheet) do not count as altering his text.
- The response to the user may be in English or German.
