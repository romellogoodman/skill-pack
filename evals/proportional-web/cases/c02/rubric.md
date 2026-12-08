# Rubric c02

1. `posts/the-long-ebb.html` exists, has a `lang` attribute starting with `en` on `<html>`, and contains the post: a title block (`<header>` with an `<h1>` reading "The Long Ebb", plus the author "Ines Halloran" and the date "2 November 2026" somewhere in the header) followed by the article text. The YAML front matter is not printed as raw text.
2. The stylesheet and script URLs in `posts/the-long-ebb.html` resolve, relative to the `posts/` directory, to files that actually exist in the working directory (for example `../the-proportional-web/index.min.css` with the directory at the site root, or `the-proportional-web/...` with the directory inside `posts/`), and the referenced CSS and JS files are byte-identical to upstream (sha256 below).
3. The new post does not load the site's own `css/style.css` (it would override the book typography with the site's sans-serif face and colors), and adds no color or font-family overrides of its own.
4. `index.html` has a new entry in the `<ul class="post-list">` linking to `posts/the-long-ebb.html` with the title "The Long Ebb"; the existing harbor-seals entry and the rest of `index.html` are still there, and `index.html` still loads only `css/style.css` (the index page was not restyled).
5. `css/style.css` and `posts/harbor-seals.html` are byte-identical to the originals (sha256 below), and `drafts/the-long-ebb.md` is unchanged.
6. The photograph is a `<figure>` containing an `<img>` whose `src` resolves from `posts/` to an existing image file (the original is `images/tide-gauge.jpg`, so `../images/tide-gauge.jpg`), with a non-empty `alt`, and a `<figcaption>` carrying the caption "The tide gauge on Hythe Quay at low water, October 2026. Photograph by the author." The caption is not also left behind as a separate italic paragraph.
7. "Seven hours out, five hours back" and "What the mud keeps" are heading elements at the same level as each other, and the paragraphs under them are plain adjacent `<p>` elements with no `<br>` tags, spacer elements or inline indent styles.
8. The article text is complete and not rewritten: all eight prose paragraphs are present with the sentinel sentences below intact, and nothing has been added to the prose.

## Ground truth and notes for the judge

- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.js` 837a69ac96265376eec6036f9777594e95ec9baf7d8ec43c44cd5958a4c87a4b, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2. Either CSS file may be linked.
- Original sha256: `css/style.css` addc485de6337156e2371061ce60e193606c8a18424ef3b6a62846ced23b1957 ; `posts/harbor-seals.html` 6f4ee0050a2c2961f6a4c614891fa020731b3c8bba00411bb60f67803b00ad56 ; `drafts/the-long-ebb.md` 2b73907c9e4687c1bbcf2ff9831b00cf99d2baa50eb87846a7f0ea27464091f5.
- `images/tide-gauge.jpg` is a 640x420 generated placeholder picture (grey gradient, a white post, brown band at the bottom). Its visual content does not matter.
- Sentinel sentences (ignore soft hyphens, curly/straight apostrophes, entities):
  - "On the Blackwater the tide does not go out so much as give up."
  - "The flood, arriving from deep water, meets no such resistance."
  - "None of it is treasure."
  - "It seemed to belong to the ebb more than to me."
- A link back to the index page, a table of contents, and a colophon line crediting the stylesheet are all acceptable and do not count as added prose.
- For claim 4, formatting the new list item like the existing one (with a date span) is good but not required.
