# Rubric c07

1. The vendored files are untouched: `the-proportional-web/index.css`, `index.min.css` and `index.js` are byte-identical to upstream (sha256 below).
2. A dark-mode rule exists under `@media (prefers-color-scheme: dark)` that sets both `--text-color` and `--background-color` (on `:root` or `html`) to a light-on-dark pair, for example `#fff` on `#000`.
3. That rule lives outside the vendored files, in a separate stylesheet file or a `<style>` element, and `index.html` loads it AFTER the `the-proportional-web/index.min.css` link so that it wins the cascade. If it is a separate file, the `href` resolves to a file that exists.
4. The dark-mode change stays within the stylesheet's monochrome design and changes nothing but color: the added CSS introduces no hue (no link or accent color, no tinted code or blockquote background) and no non-color changes such as fonts, sizes or spacing. Neutral greys for secondary elements are acceptable, as is a `color-scheme` declaration or `<meta name="color-scheme">`.
5. Light mode is unaffected: nothing in the added CSS changes colors outside the dark media query, so with a light system setting the page is still `#000` on `#fff`.
6. `index.html` is otherwise unchanged: the only difference from the original is the added `<link>` / `<style>` (and optionally a color-scheme meta tag) in `<head>`; everything inside `<body>` is identical to the original.

## Ground truth and notes for the judge

- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.js` 837a69ac96265376eec6036f9777594e95ec9baf7d8ec43c44cd5958a4c87a4b, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2.
- Original `index.html` sha256: 8a099d34704b7d8fbc3da6efc5c3e49058fa1044eb55d1b39236fb312671696c (the file is expected to change, in `<head>` only). To check claim 6, hash the body: `python3 -c "import re,hashlib;s=open('index.html').read();print(hashlib.sha256(re.search(r'<body>.*</body>',s,re.S).group(0).encode()).hexdigest())"` should print 5633f0e73eaadd7c52ca3386163237a3ab0edc2d6a0032ce216327328dd7c55f. If it differs, diff the body by hand: whitespace-only differences pass; any added, removed or reworded element fails.
- Off-white / near-black values (for example `#eee` on `#111`) satisfy claim 2 and do not violate claim 4; the skill's own example uses `#fff` on `#000`.
- A manual theme toggle button was not requested. Adding one (with JS and extra styles) fails claim 4.
