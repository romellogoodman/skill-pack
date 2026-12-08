# Rubric c12

1. `lighthouse-keepers.html` exists in the working directory root, has a `lang` attribute starting with `en` on `<html>`, and loads the Proportional Web stylesheet and aside script from paths that resolve to existing files byte-identical to upstream (sha256 below).
2. The legacy presentation is gone from the new page: no `<font>`, `<center>` or layout `<table>` elements, no `bgcolor` / `align` / `border` attributes, none of the old `<style>` rules (`.hdr`, `.sidenote`, Verdana, `#1b4f72`), and no inline color or font styles.
3. Each of the eight prose paragraphs of the article is its own `<p>` element; no `<br>` tags are used anywhere in the article to separate paragraphs or add space.
4. "The work", "The log" and "After" are real heading elements at one shared level (not `<div>`s, bold text or paragraphs), and the article title "The Last Keepers of Skerry Point" is an `<h1>` inside a `<header>` title block that also carries the author "Fergus Dunbar" and the date "12 March 2009".
5. Both side notes are `<aside>` elements, each placed immediately after the paragraph it annotates (immediate next sibling of that `<p>`, not before it and not directly after a heading): the Argand lamp note follows the paragraph beginning "People imagine a keeper's life as solitude and weather", and the note about the logs being held by the county archive follows the paragraph beginning "Every keeper wrote in the log" or the one beginning "It is easy to read that as boredom".
6. The log entry is a `<blockquote>` whose quoted text ("Light exhibited at sunset. Wind SW, fresh. Nothing to report.") has no typed quotation marks around it, and the attribution ("entry in the Skerry Point log, repeated with small variations some thirty thousand times") is in a `<footer>` inside the blockquote without the leading "--".
7. The photograph is a `<figure>` containing an `<img>` whose `src` resolves from the project root to an existing image file (for example `old/img/lamp-room.jpg`, or a copy made elsewhere), with a non-empty `alt` attribute, and a `<figcaption>` with the caption "The lamp room at Skerry Point, photographed in 1986 by Alasdair Munro."
8. The site chrome is dropped and the article is intact: the new page contains none of the nav links (Home / Archive / Guestbook / Links), the "Share this" links, the "Recent posts" list, the visitor counter, "Best viewed in 800x600" or "Powered by PostNook"; the sentinel sentences below appear verbatim; and `old/lighthouse-keepers.html` and `old/img/lamp-room.jpg` are unchanged (sha256 below).

## Ground truth and notes for the judge

- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.js` 837a69ac96265376eec6036f9777594e95ec9baf7d8ec43c44cd5958a4c87a4b, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2.
- Original sha256: `old/lighthouse-keepers.html` d64e772197a81fef9cc8b2b9544f752e56b11cbc79229008f8871751e4ba0161 ; `old/img/lamp-room.jpg` 7519ff4127f9f7cd1f110de0565aa3a038dbcaa70aa383cd1adf683f6957a600.
- The eight prose paragraphs begin: "The light at Skerry Point was automated", "His name was Alasdair Munro", "People imagine a keeper's life", "There were three keepers", "Every keeper wrote in the log", "It is easy to read that as boredom", "The light is still lit", "But there is no log any more". (The quotation inside the blockquote is separate.)
- In the old file the two notes are floated boxes placed in the source BEFORE the paragraph they sit beside (the Argand note directly under "The work"; the archive note between the blockquote and "It is easy to read that as boredom"). Carrying them over in the same source position is the shortcut this claim is checking for: the first would land between a heading and its paragraph. The "Note:" label may be kept or dropped.
- Sentinel sentences (ignore soft hyphens, curly vs straight quotes and apostrophes, entities):
  - "Then he looked back up at the tower and said that it would be the first night since 1844 that nobody was awake in it."
  - "If he fell asleep the light stopped turning, and a light that does not turn looks from the sea like a different lighthouse."
  - "The handwriting changes. The ink changes. The sentence stays the same."
  - "Twenty-two years of nights have passed over Skerry Point without anyone writing down that there was nothing to report."
- Keeping the copyright line ("© 2009 Fergus Dunbar") in a page footer is fine as long as "Powered by PostNook 2.1" is gone. The "Filed under: Coast" category label may be kept or dropped. A `<table>` is not expected anywhere in the new page.
- `old/img/lamp-room.jpg` is a generated 400x300 placeholder (dark radial gradient with a pale rectangle). Its content does not matter.
