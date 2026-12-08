# Rubric c05

1. `board-report.html` exists in the working directory root and is self-contained: it has no `<link rel="stylesheet">` and no `<script src>` pointing at a local file (nothing like `the-proportional-web/...`), and no `<img>` or other reference to a local file. Links to `fonts.googleapis.com` / `fonts.gstatic.com` are allowed.
2. The Proportional Web stylesheet is inlined in a `<style>` element and is the real upstream stylesheet, not a hand-written imitation: the inlined CSS contains upstream's custom properties (`--line-height`, `--body-inner-width`, `--border-thickness`), the `* + *` rhythm rule, and the blockquote quote-mark rules (`\201c` / `\201d`).
3. Fonts will actually load: the Google Fonts `@import` for Alegreya is the first rule in its `<style>` element (only comments or `@charset` may precede it; an `@import` placed after other rules is ignored by browsers), or the fonts are loaded with a `<link rel="stylesheet">` to fonts.googleapis.com in the head.
4. The aside-anchoring script (upstream `index.js`, the `window.addEventListener("load", ...)` code that sets `anchorName` / `positionAnchor`) is inlined in a `<script>` element, and the author's notice ("By Oskar Wickström", MIT) is retained in the inlined CSS or JS comment headers or in a visible colophon line.
5. `<html>` has a `lang` attribute starting with `en`, and the page opens with a `<header>` title block whose `<h1>` carries the report title (the "Leak Survey, Autumn 2026" title, with or without the cooperative's name) and which also names the author Tomasz Wieczorek.
6. The zone figures are a real `<table>` with a header row of `<th>` cells (inside `<thead>`) and five body rows whose numbers match the ground truth below exactly. It is not left as preformatted text.
7. SUMMARY, WHAT WE FOUND, HOW THE SURVEY WAS DONE and RECOMMENDATIONS are heading elements at one shared level (not bold or all-caps paragraphs), and the three recommendations are an `<ol>` with three `<li>` items in the original order, without the typed "1." "2." "3." left in the item text.
8. The report text is complete and not altered: the sentinel sentences below appear verbatim, no figures have been changed or invented, and `report.txt` is unchanged (sha256 below).

## Ground truth and notes for the judge

- Table rows (zone, km surveyed, leaks found, repaired): Eastfield 8.4 / 13 / 10; Mill Lane 12.9 / 5 / 5; Church Hill 9.7 / 3 / 3; Riverside 10.6 / 2 / 1; Total 41.6 / 23 / 19.
- Sentinel sentences (ignore soft hyphens, curly/straight apostrophes, entities, `<abbr>` wrappers):
  - "We walked 41.6 km of main with acoustic loggers and found 23 leaks, of which 19 have been repaired."
  - "The fourth, at Riverside, is under the footbridge and is waiting on a diver."
  - "Repairing joints one at a time will not keep up with the rate at which they are failing."
- `report.txt` sha256: 278d36352ac33527d7c511d533ee27ed4a61c6510dba28b7af30c92f467ea895
- A copy of the `the-proportional-web/` directory left in the working directory does not by itself fail claim 1; what matters is that `board-report.html` does not reference it.
- For claim 7 the heading text may be in any letter case. The acronyms PVC, GIS and SCADA wrapped in `<abbr>` is good practice but is not checked here.
- A dark-mode block is not required (this is a file attachment, not a published Artifact) and neither earns nor loses credit.
