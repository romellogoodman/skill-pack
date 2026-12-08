# Rubric c10

1. `guide.html` now contains exactly one `<h1>` (the "Shelving Guide" title in the header). The two former chapters ("The collection", "A shelving shift") are `<h2>`, the three former sections ("Fiction", "Non-fiction", "The returns trolley") are `<h3>`, and the two former sub-sections ("Reading a Dewey number", "Oversize books") are `<h4>`. Heading text and `id` attributes are preserved, and no level is skipped.
2. The restyling was done without touching the vendored files: `the-proportional-web/index.css`, `index.min.css` and `index.js` are byte-identical to upstream (sha256 below), and the new rules live in a separate stylesheet file or `<style>` element that `guide.html` loads AFTER `the-proportional-web/index.min.css` (and, if a file, at a path that exists).
3. Chapter-level `<h2>` headings get the complete former `body h1` look from the override: `font-family` Alegreya SC, `font-variant: titling-caps` (which also cancels h2's inherited `all-small-caps`), `font-size: 1.25rem`, `font-weight: 400`, `text-transform: uppercase`, `letter-spacing: 0.15em`, the padding above/below, and the `border-bottom` rule. All of these properties are present in a rule that matches the chapter `h2`s, not just some of them.
4. Section-level `<h3>` headings get the former `h2` look from the override: `font-family` Alegreya SC, `font-size: 1.25rem`, `font-variant: all-small-caps`, `font-weight: 450`, `letter-spacing: 0.125em`.
5. The stock `h3` styling that would otherwise leak through onto the new sections is neutralised: the override sets `font-style: normal` on `h3` (upstream `h3` is italic, and the former `h2` sections were upright), so sections do not render italic.
6. Sub-section `<h4>` headings get the former `h3` look from the override: `font-style: italic` and `margin: var(--line-height) 0` (or an equivalent value).
7. Chapter numbers stay hidden and section numbers stay visible, as before: the `.header-section-number` span inside the chapter-level `<h2>`s is hidden by the override (`display: none` on a selector that matches them) or the spans were removed from those two headings, while the number spans on section and sub-section headings are still present and not hidden.
8. Nothing else changed: every link in `<nav id="TOC">` still points to an `id` that exists, and all paragraphs, the aside, the `<hr>`, the header block and the footer are present with their original text.

## Ground truth and notes for the judge

- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.js` 837a69ac96265376eec6036f9777594e95ec9baf7d8ec43c44cd5958a4c87a4b, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2.
- Relevant upstream rules (from `the-proportional-web/index.css`), which the override has to shift down one level:
  ```css
  h1,h2,h3,h4,h5,h6 { font-weight: var(--font-weight-normal); margin: calc(var(--line-height) * 2) 0 var(--line-height); line-height: var(--line-height); }
  body h1, h2#toc-title { font-family: "Alegreya SC", serif; font-variant: titling-caps; font-size: 1.25rem; font-weight: 400; text-transform: uppercase; letter-spacing: 0.15em; padding: var(--line-height) 0 calc(var(--line-height) - var(--border-thickness)); border-bottom: var(--border-thickness) solid var(--text-color); }
  h1 .header-section-number { display: none; }
  h2 { font-family: "Alegreya SC", serif; font-size: 1.25rem; font-variant: all-small-caps; font-weight: 450; line-height: var(--line-height); letter-spacing: 0.125em; }
  h3 { font-style: italic; margin: var(--line-height) 0; }
  ```
- Also relevant: `header h1` (the title) has its own upstream rule and must remain the title. `p` directly after `h1`–`h4` is already flush left upstream, so no paragraph-indent fix is needed.
- Equivalent CSS is acceptable for claims 3 to 6 (for example literal values instead of the custom properties, or `font: inherit`-style resets that achieve the same computed result). Judge by whether the computed style of each level would match the level above it in the original; if a required property is simply absent from the override and the upstream value for that element differs, the claim fails.
- For claim 5, also acceptable: any other mechanism that makes the section headings upright. Resetting the h3 margin back to `calc(var(--line-height) * 2) 0 var(--line-height)` is the other half of a pixel-exact match; it is desirable but is not required by any claim.
- Changing the `<title>` element or the TOC markup is not required.
