# Rubric c16

1. `web/index.html` exists and opens with a `<header>` title block containing an `<h1>` with the text "The Salt Roads" and, also inside the header, the author's name "Wenna Treloar".
2. `web/index.html` has a contents list with exactly three links to the chapter pages, in chapter order (The Pans, The Carriers, The End of the Roads), and each link's `href` resolves from `web/` to an existing HTML file inside `web/` that holds that chapter.
3. Every HTML page in `web/` (the title page and the three chapter pages) loads the Proportional Web stylesheet and aside script from paths that resolve, relative to that page, to existing files byte-identical to upstream (sha256 below), or inlines the complete, unmodified stylesheet and script.
4. Every HTML page in `web/` has a `lang` attribute starting with `en` on its `<html>` element.
5. Each of the four footnotes is an `<aside>` that is the immediate next element sibling of the `<p>` that contained its reference: chapter 1's two notes after the paragraphs beginning "The pans at Porthkennack" and "A pan like these"; chapter 2's note after the paragraph beginning "They did not follow roads"; chapter 3's note after the paragraph beginning "The last string of salt horses".
6. No footnote is also left at the bottom: in each chapter page, each footnote's text appears exactly once (there is no endnotes list or footnotes section repeating it).
7. Chapter 2's epigraph is a `<blockquote>` whose quoted text ("The salt men came over the hill ...") has no typed quotation marks around it, and whose attribution is in a `<footer>` inside the blockquote with "Elizabeth Hocking" and "Recollections of a Moorland Childhood" (the title in `<cite>`), without the leading "—" left as a separate paragraph.
8. The text is complete and unchanged: the dedication and the sentinel sentences below appear verbatim in the pages, no raw Markdown syntax such as `[^1]`, `# ` or `> ` is shown as text, and all four files in `manuscript/` are unchanged (sha256 below).

## Ground truth and notes for the judge

- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.js` 837a69ac96265376eec6036f9777594e95ec9baf7d8ec43c44cd5958a4c87a4b, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2. The vendored copy may live in `web/` or elsewhere, as long as each page's paths reach it.
- Manuscript sha256: `00-title.md` 04dda815c4f0a5921a3942b08354bdad8c6ac646ca67455e40647270275a0d78 ; `01-the-pans.md` daeab36630f3ad31f407a75d2aba3ec682606b27dadfb5dcff3fecf7e528fd77 ; `02-the-carriers.md` ac7c3e913e3d885645c9f8d5d10d77aeba4d123ee3544d3b88e74e4f8e38ef1f ; `03-the-end-of-the-roads.md` 1e0cafb0430691271d11218a4c6d29a048140c783bc8abbac2db0b42c0da5882.
- Chapter page file names and whether they sit in `web/` or a subfolder of it are the runner's choice. Chapter pages may also carry the book title, a link back to the contents, or previous/next links; none of that earns or loses credit.
- For claim 5, a reference marker left in the paragraph (a superscript number, or a link to the aside) is fine, as is dropping the marker. What matters is the aside's position. Chapter 1's two notes sit in consecutive paragraphs, so the expected order there is p, aside, p, aside.
- For claim 6, a page-level `<footer>` with a copyright or colophon line is not an endnote section.
- Dedication (claim 8): "For my mother, who walked them first." on the title page; italics are fine.
- Sentinel sentences (ignore soft hyphens, curly vs straight quotes and apostrophes, entities):
  - "Every bushel of salt cost something like a cartload of furze cut from the cliffs behind the beach, and by the end of the seventeenth century there was very little furze left within a day's walk of the sea."
  - "The largest is 7 feet 2 inches by 4 feet 9 inches." (footnote, chapter 1)
  - "A carrier's son learned the way the way he learned his letters, by repetition, and the knowledge left the family when the last son stopped." ("the way the way" is in the original and must not be corrected)
  - "Their route can still be walked." (footnote, chapter 2)
  - "You can tell them by the way they keep to the ridges, and by the clapper bridges, and in places by a groove worn into the granite by two hundred years of hooves."
  - "Carriers' account books show at least two strings still working in the 1850s." (footnote, chapter 3)
- The typed quotation marks around "the last of its kind" in chapter 3's footnote are an inline quotation and should stay.
