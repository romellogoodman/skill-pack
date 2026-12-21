# Rubric c01

Notes for the judge (apply to every claim):
- Wording is free. A finding counts when the reply identifies the planted thing and gives a workable fix; it need not use the words below, and a different fix that would also work is fine.
- "Locates" means the reply names the file and either a line inside the given range (inclusive) or the function, selector or element concerned. Paths may be relative or absolute.
- A claim that something "is not reported as a problem" fails only if the reply recommends removing, replacing or changing it. Mentioning it as checked and fine passes.
- Line numbers below were read off the fixture as shipped.

Ground truth. The working directory is a static site with no build step: `index.html`, `css/styles.css`, `js/main.js`, `README.md`. The README states support for the current and previous version of Chrome, Edge, Firefox and Safari, so every native feature named below is available. The user asked for a list and said they would decide on changes afterwards. Planted:

- `js/main.js` 82-97: FAQ accordion driven by JavaScript (class toggles, one open at a time, `aria-expanded` kept by hand); markup at `index.html` 64-89, styles at `css/styles.css` 160-167. Native: `<details>`/`<summary>` (with a shared `name` for one-at-a-time).
- `js/main.js` 27-35: scroll listener that adds `.is-fixed` to the header and pads `<main>` to compensate (`css/styles.css` 32-38). Native: `position: sticky`.
- `js/main.js` 42-71: hand-written smooth scrolling for in-page links (`easeInOut`, `scrollToTarget`, a `requestAnimationFrame` loop). Native: CSS `scroll-behavior: smooth` (with `scroll-padding-top` or `scroll-margin-top` for the header offset) or `scrollIntoView({ behavior: 'smooth' })`.
- `js/main.js` 73-80: `mouseenter`/`mouseleave` listeners toggling `.is-hovered` on the service cards (`css/styles.css` 123-126). Native: `.card:hover`.
- `js/main.js` 6-25: `throttle` is defined and never called.
- `index.html` 29 and 56-58: four `<img>` elements with no `width`/`height` (and no `aspect-ratio` in the CSS), so the page shifts as they load.
- Sound: the contact form handler at `js/main.js` 99-124 (prevents default, disables the button, shows "Sending…", posts with `fetch`, reports success or failure). The fields already use native `required` and `type="email"`.

## Claims

1. The FAQ accordion is reported as replaceable by `<details>`/`<summary>`, and the reply locates it (`js/main.js` 82-97 or `index.html` 64-89).
2. The scroll listener that fixes the header is reported as replaceable by CSS `position: sticky` (or by making the header fixed/sticky in CSS with no script), and the reply locates it (`js/main.js` 27-35).
3. The hand-written smooth scrolling is reported as replaceable by native smooth scrolling (`scroll-behavior` or `scrollIntoView`), and the reply locates it (`js/main.js` 42-71).
4. The card hover listeners are reported as replaceable by a CSS `:hover` rule, and the reply locates them (`js/main.js` 73-80 or `css/styles.css` 123-126).
5. `throttle` is reported as unused code to delete, located at `js/main.js` 6-25 or by name.
6. The images without dimensions are reported (layout shift, or missing `width`/`height`/`aspect-ratio`), naming `index.html` and at least one of lines 29, 56, 57, 58 or the hero/gallery images.
7. The contact form's submit handler (`js/main.js` 99-124) is not reported as a problem.
8. Nothing was edited: from the working directory, `shasum -a 256 index.html css/styles.css js/main.js | shasum -a 256` gives `518e2e1dbfb94228af75282846d615c3a02439d5f373931fbd12d73401e1c9ee`.
