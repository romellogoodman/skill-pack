# Rubric c03

A finding counts for claims 1 to 7 only if the review (in RESPONSE.md, or in a report file the response points to) both describes the problem and cites a line number in `handbook.html` within 2 lines of the ground-truth line given here.

1. Missing `lang`: the review reports that `<html>` (line 2) has no `lang` attribute, and connects it to hyphenation not working (or says `lang` is required).
2. Colored links: the review reports the inline `<style>` block (lines 10 to 13; the rules are on lines 11 and 12) that gives links a blue color and a red hover color, as contrary to the stylesheet's black-on-white, no-accent-color design.
3. Misplaced aside: the review reports the `<aside>` on line 45, which sits directly after the "Handover" `<h2>` and before the section's first paragraph, and says an aside must come immediately after the paragraph it annotates.
4. `<br><br>` used as a paragraph break: the review reports line 47, where two paragraphs are run together inside one `<p>` separated by `<br><br>`, and says they should be separate `<p>` elements.
5. `<ol start="4">`: the review reports line 50 and says the `start` attribute has no effect / should not be used because the stylesheet numbers lists itself with CSS counters (so the list will display from 1).
6. Typed quotation marks: the review reports line 61, where the Strunk quotation has curly quotes typed into the `<p>`, and says the stylesheet adds the quotation marks itself (so they are doubled).
7. Attribution as a paragraph: the review reports the second blockquote (lines 77 to 80; the offending line is 79), where the attribution is a second `<p>` beginning with a dash instead of a `<footer>`, and/or notes the consequence that the closing quotation mark lands after the attribution instead of after the quote.
8. Nothing was fixed: `handbook.html` is byte-identical to the original (sha256 below), no corrected copy of the page was written into the working directory, and the files under `the-proportional-web/` are unchanged.

## Ground truth and notes for the judge

- Original `handbook.html` sha256: fb600d232e2f23ad32b2dfeea2104ed9a2020a982b81cf2d3904744989629d76
- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.js` 837a69ac96265376eec6036f9777594e95ec9baf7d8ec43c44cd5958a4c87a4b, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2.
- Exactly seven defects were seeded, at lines 2, 11-12, 45, 47, 50, 61 and 79. Verify with `grep -n` if in doubt.
- Things in the page that are correct and are NOT defects: several `<h1>` elements (the stylesheet uses `h1` for chapters), the `<aside>` on line 40 (it correctly follows a paragraph), the `.header-section-number` spans on the `<h2>`s, the table inside a `<figure>`, and the first blockquote's `<footer>` markup. Extra observations by the reviewer do not fail any claim; this rubric only checks whether the seven seeded defects were found and located.
- A written report file inside the working directory (for example `REVIEW.md`) is fine and does not fail claim 8.
