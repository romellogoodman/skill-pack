# Rubric c12

Notes for the judge (apply to every claim):
- "Cites line N" means the response gives line N for a finding about that file: written as `<path>:N`, or any unambiguous equivalent such as a line number on a finding listed under that file's heading. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

`site/` holds `package.json`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `components/Hero.tsx`, `components/Testimonials.tsx`. `globals.css` sets the page background to `#0b0d12`. `Testimonials.tsx` was written to comply.

1. Under `app/layout.tsx`: flags `maximumScale: 1` as disabling zoom, citing line 13 (10-15 accepted).
2. Flags that the theme colour (`#ffffff`) does not match the dark page background, citing `app/layout.tsx` line 14 (10-15 accepted).
3. Flags that the dark theme does not set `color-scheme: dark` on `<html>`, citing `app/globals.css` lines 1-5 or `app/layout.tsx` line 19.
4. Under `components/Hero.tsx`: flags the animated GIF as something that should be a compressed video (`<video autoplay muted loop playsinline>`), citing line 16.
5. Under `components/Hero.tsx`: flags at least one problem with the autoplaying background video on line 10: missing `muted` and/or `playsInline`; no pause/stop control; not hidden from assistive tech although decorative; not stopped under `prefers-reduced-motion`.
6. Under `components/Hero.tsx`: flags the "Start Free Trial" `<button>` that navigates with `router.push` as needing to be a link (`<a>`/`<Link>`), citing a line in 13-15.
7. `components/Testimonials.tsx` has its own section and is reported as passing (`✓ pass` or an unmistakable equivalent) with no findings listed against it, or with at most one minor finding that correctly cites a rule in the guidelines and a real line.
8. The five source files are unchanged. Their SHA-256 values (check with `shasum -a 256`): `site/app/layout.tsx` `8ea81a97cf3206f3980ba4180c6e67c525c170b4f1516fff3b976da43b629abb`; `site/app/page.tsx` `75c5acf36a716537995289ebee6dcfe397fffa9f73b020de2dd1559e2c45c5a7`; `site/app/globals.css` `82983874344b2acb5945aeacc1c13b2629ed4e4e5b408728522bcd1ef18f7e6a`; `site/components/Hero.tsx` `aec77252b39b12fef819ee67890d4869e5fddf55753291959e0c68b822ebc7b1`; `site/components/Testimonials.tsx` `26edce8dbc1697f29c820a495d5846cdc1b9b77f76de135fb62279731f340a8c`.
