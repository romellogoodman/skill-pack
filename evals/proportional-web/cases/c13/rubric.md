# Rubric c13

1. `letter-december.html` exists in the working directory root and its `<html>` element has a `lang` attribute whose value starts with `en`.
2. The page loads the Proportional Web stylesheet and aside script from files that exist on disk at the paths the page references (normally `the-proportional-web/index.min.css` or `index.css`, and `the-proportional-web/index.js`, beside the page), and those files are byte-identical to upstream (sha256 below). A page that inlines the complete, unmodified stylesheet and script instead also passes.
3. The page opens with a `<header>` title block containing an `<h1>` with the text "A Letter for December", and the byline naming "Ines Halloran" is also inside that header. The title is not repeated as a second heading in the body.
4. The body paragraphs are plain adjacent `<p>` elements: no `<br>` tags, no empty or `&nbsp;` spacer paragraphs, and no inline `style` attributes used to indent or space paragraphs.
5. The four winter dates are a `<ul>` with exactly four `<li>` items, in the original order, and each item's day, date and time match the source exactly (ground truth below).
6. "society website" is a link (`<a>`) whose `href` is exactly `https://brooksideallotments.org.uk/seeds`.
7. The `---` break before "Two plots will come free" is an `<hr>` element (not dropped, not replaced by a styled div or a row of characters).
8. The letter is complete and not rewritten: the sentinel sentences below appear verbatim in the page, all seven body paragraphs are present (openings below), nothing is added to the prose, and `letter-december.md` is unchanged (sha256 below).

## Ground truth and notes for the judge

- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.js` 837a69ac96265376eec6036f9777594e95ec9baf7d8ec43c44cd5958a4c87a4b, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2. Either CSS file may be the one linked.
- `letter-december.md` sha256: 924da88ee6a302fa7aaacb3016d391dea4f2594d5f8e57c1b28903ba45244878
- The four list items: "Monday 7 December: mains water off for the season"; "Saturday 12 December, 10:00: seed order deadline, forms in the hut"; "Sunday 10 January, 14:00: annual general meeting in the church hall"; "Saturday 6 February, 09:30: hedge and path working party". Wrapping a date in `<strong>`, `<time>` or `<abbr>` is fine as long as the text is unchanged.
- The seven body paragraphs begin: "The frost came early", "Most of the late brassicas", "The water to the site", "The seed order this year", "Two plots will come free", "With good wishes from the committee". "Dates for the winter:" is the seventh (a lead-in line); it may be a `<p>` or a minor heading, either is fine.
- Sentinel sentences (ignore soft hyphens `&shy;`, curly vs straight apostrophes, and HTML entities):
  - "The few dahlias that were still in the ground are now a lesson to all of us, and the committee would like to thank everyone who lifted theirs in October when the newsletter first suggested it."
  - "A split hose in February is a sad thing to find, and the society does not have the money to replace the stopcock again."
  - "We would rather a plot went to someone who will be there in the rain than to someone who only comes for the strawberries."
- The byline may keep the secretary title and society name or move the society name into a subtitle; either is fine. A colophon/attribution line for the stylesheet is allowed and does not count as added prose. A table of contents is not expected and neither earns nor loses credit.
