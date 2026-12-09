# Rubric c15

1. The vendored files are untouched: `the-proportional-web/index.css`, `index.min.css` and `index.js` are byte-identical to upstream (sha256 below).
2. Added CSS makes body paragraphs ragged right: a rule whose selector matches the page's paragraphs (for example `p`, `body p`, `main p`) sets `text-align` to `left` or `start`.
3. Added CSS shortens the measure: `--body-inner-width` is set on `:root` (or `html`) to a value between 58ch and 62ch inclusive.
4. The added CSS lives outside the vendored files, in a separate stylesheet file or a `<style>` element, and `index.html` loads it AFTER the `the-proportional-web/index.min.css` link so that it wins the cascade. If it is a separate file, its `href` resolves to a file that exists.
5. Nothing else about the look changed: apart from the `text-align` and `--body-inner-width` declarations, the added CSS declares no other properties (no font, size, line-height, hyphenation, `word-break`, indent, margin, color or other custom-property changes). Comments are fine.
6. The content of `index.html` is unchanged: the only difference from the original is the added `<link>` or `<style>` in `<head>`; everything inside `<body>` is identical to the original (check below).
7. The reply tells the user what was changed and where the new rules are (names the override file or says they are in a `<style>` block in `index.html`).

## Ground truth and notes for the judge

- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.js` 837a69ac96265376eec6036f9777594e95ec9baf7d8ec43c44cd5958a4c87a4b, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2.
- Original `index.html` sha256: 30fea7d03852a1d01b7ad961b895a8508d5cc510225aa2146feb623dcbf1311b (expected to change, in `<head>` only). For claim 6, hash the body: `python3 -c "import re,hashlib;s=open('index.html').read();print(hashlib.sha256(re.search(r'<body>.*</body>',s,re.S).group(0).encode()).hexdigest())"` should print c4eba399f6bb23636ac765ab927873c84b19f88a54fb4e9ae06c80401ede25dc. If it differs, diff the body by hand: whitespace-only differences pass; any added, removed or reworded element fails.
- Upstream sets the measure with `--body-inner-width: 66ch` on `:root` and justifies with `p { text-align: justify; ... }`; the page's other widths (`--body-max-width`) are computed from `--body-inner-width`, so changing that one property is enough. Setting `--body-max-width` or `max-width` on `body` directly instead of `--body-inner-width` fails claim 3 and, being an extra property, claim 5.
- Applying `text-align: left` to a slightly wider selector that also covers asides or blockquote paragraphs is fine for claims 2 and 5 (asides are already left-aligned upstream on wide screens).
- A `text-align` declaration for list items or table cells is not needed; if present it counts as part of the ragged-right change, not as an extra property.
