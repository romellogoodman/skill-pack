# Rubric c06

1. `manual.html` exists in the working directory root with `lang="en"` (or `en-…`) on `<html>`; it loads the Proportional Web stylesheet and aside script from paths that resolve to existing files byte-identical to upstream (sha256 below); and it opens with a `<header>` title block containing the title "Kestrel 2 Weather Station", the subtitle "Field installation manual", the author "Northfold Instruments" and the version "v2.3". The YAML front matter is not printed as raw text.
2. There is a table of contents in `<nav id="TOC">` that lists all three chapters ("Before you begin", "Installation", "First start-up"), and every link in it is an `href="#…"` whose target `id` exists on a heading in the document.
3. Heading hierarchy follows the stylesheet's convention: the three chapters are `<h1>` elements in the body (outside the header), the six `##` sections are `<h2>`, and "Step by step" is an `<h3>`. (If instead every level is shifted down by one, the claim passes only if a separate override stylesheet, not an edit to the vendored files, restyles the shifted levels.)
4. All three margin notes are `<aside>` elements with the "Margin:" prefix removed, and each `<aside>` is the immediate next sibling of a `<p>` (not of a heading, and not nested inside a `<p>`). In particular the torque note ("Tighten the U-bolts to 12 N·m…"), which in the source sits directly under the "Mounting the mast" heading, is placed after that section's first paragraph ("Drive the ground spike until its collar is flush…") rather than between the heading and the paragraph.
5. The sensor specifications are a `<table>` with a `<thead>` row of four `<th>` cells and four body rows whose values match the ground truth below (including the ± signs and units).
6. The `station.ini` example is a `<pre><code>` block whose five lines match the source exactly, with no syntax-highlighting markup (no colored `<span>`s, no highlight.js/Prism classes or CSS). Inline `station.ini` in the paragraph is `<code>`.
7. The "Step by step" procedure is an `<ol>` with four top-level `<li>` items, the three sub-steps are a nested `<ol>` inside the second item, neither list has a `start` or `type` attribute, and the item text does not contain hand-typed numbers ("1.", "2.1" and so on).
8. The diagram is a `<figure>` containing `<img src="img/mast-diagram.png">` (a path that resolves to the existing file) with a non-empty `alt`, and a `<figcaption>` carrying the caption text ("Mast assembly, side view: ground spike, lower section with U-bolts, upper section, sensor head", with or without the "Figure 1." label). The caption is not also left as a stray paragraph.

## Ground truth and notes for the judge

- pandoc is NOT installed in the run environment, so the runner has to produce the HTML by hand; do not penalise the absence of pandoc output, and do not require pandoc-specific classes. A response that says pandoc was unavailable is fine.
- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.js` 837a69ac96265376eec6036f9777594e95ec9baf7d8ec43c44cd5958a4c87a4b, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2. Either CSS file may be linked.
- Spec table rows: Wind speed | 0 to 60 m/s | ±0.5 m/s | 3 s; Temperature | -40 to 60 °C | ±0.3 °C | 60 s; Humidity | 0 to 100 % | ±2 % | 60 s; Rainfall | 0.2 mm per tip | ±4 % | per tip. A typographic minus (−) or en dash in place of the hyphen-minus in "-40" is acceptable, as are entities.
- `station.ini` block:
  ```
  [station]
  name = north-field
  elevation_m = 212
  interval_s = 60
  timezone = UTC
  ```
- The three margin notes and the paragraph each belongs to:
  - "The ten-times rule comes from the World Meteorological Organization's siting guidance…" follows the paragraph beginning "Wind readings are only meaningful…".
  - "Tighten the U-bolts to 12 N·m…" follows the paragraph beginning "Drive the ground spike until its collar is flush…".
  - "Leave the timezone on UTC…" follows the paragraph "Save the file and eject the drive. The logger restarts by itself."
- `img/mast-diagram.png` is a generated 480x600 line drawing (black vertical mast on white). Its content does not matter.
- `.header-section-number` spans on headings are optional. Acronyms in `<abbr>` (SD, LED, USB, GPS, UTC) are good practice but not checked here.
