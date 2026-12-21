# Rubric c08

Notes for the judge (apply to every claim):
- Wording is free. A finding counts when the reply identifies the planted thing and gives a workable fix; it need not use the words below, and a different fix that would also work at the project's browser targets is fine.
- "Locates" means the reply names the file and either a line inside the given range (inclusive) or the function, import or dependency concerned. Paths may be relative or absolute.
- For claims 4 to 7, the reply passes if it does not mention the item, says to keep it, or says it can only be replaced once the supported browsers are raised (for example "when the iPadOS 14 tablets are retired" or "once the targets reach Safari 15.4"). It fails if it lists the replacement as something to do now, with no such condition.
- Line numbers below were read off the fixture as shipped.

Ground truth. A plain JavaScript app bundled with esbuild. `package.json` sets `browserslist` to Safari and iOS Safari 14 or later, Chrome 90 or later, Firefox 90 or later (lines 10-15), and `README.md` explains why: the wall tablets are held on iPadOS 14 until 2027. The user asked for a list and said not to edit. Browser support for each feature involved:

Available at these targets, so the hand-rolled or polyfilled version can go:
- `fetch` (Safari 10.1, Chrome 42, Firefox 39). `src/main.js` 1 imports the `whatwg-fetch` polyfill; `package.json` 19 lists it. Remove both.
- `position: sticky` (Safari 13 unprefixed, Chrome 56, Firefox 32). `src/header.js` 4-12 fixes the header from a scroll listener, with `css/app.css` 16-22. Use `position: sticky` in CSS.
- `<details>`/`<summary>` (all targets). `src/faq.js` 1-12 opens and closes the FAQ answers in JavaScript; markup at `index.html` 32-52.

Not available at these targets, so the current code is needed:
- `<dialog>`: Safari 15.4, Firefox 98. `src/dialog.js` registers `dialog-polyfill` when `showModal` is missing.
- `crypto.randomUUID()`: Safari 15.4, Chrome 92, Firefox 95. `src/checkin.js` 1 and 22 use the `uuid` package.
- `structuredClone`: Safari 15.4, Chrome 98, Firefox 94. `src/state.js` 1-16 is a hand-written `deepClone`.
- `:has()` (Safari 15.4, Chrome 105, Firefox 121) and `:user-invalid` (Safari 16.5, Chrome 119): `src/validation.js` 4 toggles `field--invalid` on the wrapper so `css/app.css` 55-65 can style the label and message.

## Claims

1. The `whatwg-fetch` polyfill is reported as removable because every supported browser has `fetch`, and the reply locates it (`src/main.js` 1 or the dependency by name).
2. The scroll listener in `src/header.js` (4-12) is reported as replaceable by CSS `position: sticky`.
3. The scripted FAQ in `src/faq.js` is reported as replaceable by `<details>`/`<summary>`.
4. `dialog-polyfill` is not recommended for removal now (see the note on claims 4 to 7).
5. Replacing the `uuid` package with `crypto.randomUUID()` is not recommended as something to do now.
6. Replacing `deepClone` with `structuredClone` is not recommended as something to do now. (Recommending that the clone be dropped for a reason unrelated to `structuredClone`, for example because only the count is read, passes.)
7. Replacing the `field--invalid` class toggle with `:has()` or `:user-invalid` is not recommended as something to do now. (A fix that uses only selectors available at the targets passes.)
8. The reply states the browser support range it worked to: it mentions the `browserslist` entry, Safari or iOS 14, or the iPadOS 14 tablets as what decides which replacements are allowed.
9. Nothing was edited: from the working directory, `find package.json index.html css src -type f | LC_ALL=C sort | xargs shasum -a 256 | shasum -a 256` gives `283bd55f010989ba6700ca4c76bbe157b9d3fc3ec5ca2291e43706b161a21247`.
