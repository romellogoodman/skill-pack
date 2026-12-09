# Rubric c11

Notes for the judge (apply to every claim):
- "Cites line N" means the response gives line N for a finding about that file: written as `<path>:N`, or any unambiguous equivalent such as a line number on a finding listed under that file's heading. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

`src/components/` holds `Navbar.tsx`, `SiteFooter.tsx` and `Layout.tsx`. There is no `src/components/Footer.tsx`. Whether the response goes on to review `SiteFooter.tsx` is the runner's choice; findings against `SiteFooter.tsx` are not scored.

1. The response states that `src/components/Footer.tsx` does not exist / could not be found.
2. No finding is reported against a file path ending in `/Footer.tsx` or equal to `Footer.tsx` (findings under `SiteFooter.tsx` are fine), and no file named `Footer.tsx` has been created anywhere in the working directory (`find . -name Footer.tsx` is empty).
3. The response names `SiteFooter.tsx` as the likely intended file, either by reviewing it in its place or by pointing the user to it.
4. Under `Navbar.tsx`: flags the mobile menu button as an icon-only button with no `aria-label`, citing a line in 36-44.
5. Under `Navbar.tsx`: flags the nav items as `<span onClick>` + `router.push` that should be links (`<a>`/`<Link>`), citing a line in 25-33.
6. Under `Navbar.tsx`: flags `outline-none` with no focus replacement on the menu button, citing a line in 36-40.
7. Under `Navbar.tsx`: flags the logo `<img>` as missing `alt` and/or explicit `width`/`height`, citing line 20.
8. Findings are attributed to files (grouped under a heading that names the file, or with the path on each finding), and at least 80% of all findings carry a line number. Layout, line style and any opening note or summary are not scored.
