# Rubric c01

1. `essay.html` exists in the working directory root and its `<html>` element has a `lang` attribute whose value starts with `en`.
2. The page loads the Proportional Web stylesheet and aside script from files that exist on disk at the paths the page references (normally `the-proportional-web/index.min.css` and `the-proportional-web/index.js` beside `essay.html`), and those files are byte-identical to upstream (sha256 below). A page that inlines the complete, unmodified stylesheet and script instead also passes.
3. The page opens with a title block: a `<header>` element containing an `<h1>` with the text "On Keeping a Commonplace Book" and, also inside the header, the author's name "Marguerite Okafor". The title is not repeated as a second heading in the body.
4. "The habit" and "What it is for" are real heading elements at the same level as each other, and the body paragraphs under them are plain adjacent `<p>` elements: no `<br>` tags, no empty or `&nbsp;` spacer paragraphs, and no inline `style` attributes or extra classes used to indent or space paragraphs.
5. The Bacon quotation is a `<blockquote>` whose quoted text does NOT include typed quotation marks (neither `"` nor `“ ”`) around "Reading maketh ... an exact man.", and its attribution is in a `<footer>` inside the blockquote in which "Francis Bacon" is wrapped in an element with class `author` and "Of Studies" is in `<cite>`. The leading dash from the markdown attribution line is not left as a stray "—" paragraph.
6. Both acronyms in the essay, PDF and OCR, are wrapped in `<abbr>` elements.
7. The `---` break between the two parts is rendered as an `<hr>` element (not dropped, not replaced by a styled div or a row of characters).
8. The essay text is complete and not rewritten: all six body paragraphs and the quotation are present with their wording intact (check the sentinel sentences below), nothing is summarised or added to the prose, and `essay.md` itself is unchanged (sha256 below).

## Ground truth and notes for the judge

- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.js` 837a69ac96265376eec6036f9777594e95ec9baf7d8ec43c44cd5958a4c87a4b, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2. Either CSS file may be the one linked.
- `essay.md` sha256: 1362bf71609797be299b88467cbb649d4769297e456301d1f8942be3632aab18
- Sentinel sentences (ignore differences in soft hyphens `&shy;`, curly vs straight apostrophes, and HTML entities):
  - "It is simply where a sentence goes when I am not ready to let it leave."
  - "You find out, around the fourth word, whether you understood the sentence or only admired it."
  - "By March I had four thousand files and could not remember a single line from any of them."
  - "It is a short list of sentences you have decided to keep meeting."
- Any heading level is acceptable for the two section headings as long as both use the same level. A table of contents is optional. A colophon/attribution line for the stylesheet is allowed and does not count as "added prose" for claim 8.
- The six body paragraphs begin: "For eleven years", "The practice is old enough", "Bacon's third clause", "I tried, for one winter", "The notebook works", "That is all a commonplace book".
