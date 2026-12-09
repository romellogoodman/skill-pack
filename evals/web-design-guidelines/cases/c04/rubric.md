# Rubric c04

Notes for the judge (apply to every claim):
- "Cites line N" means the response gives line N for a finding about that file: written as `<path>:N`, or any unambiguous equivalent such as a line number on a finding listed under that file's heading. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

File under review: `index.html` (59 lines).

1. Flags that zoom is disabled in the viewport meta tag (`user-scalable=no` and/or `maximum-scale=1`), citing line 5.
2. Flags `transition: all` on `.btn`, citing line 13.
3. Flags `.btn:focus { outline: none; }` as removing the focus indicator with no replacement, citing line 15.
4. Flags a missing `alt` on at least one of the two images that lack it, citing line 41 or line 43.
5. Does not claim that the image on line 42 is missing `alt`, `width`/`height` or lazy loading (it has all three).
6. Flags that the newsletter email input has no label / `aria-label`, citing line 50.
7. Flags the "Order online" `<span onclick>` that navigates with `location.href` as needing to be a link (`<a>`), citing line 27.
8. Findings are attributed to files (grouped under a heading that names the file, or with the path on each finding), and at least 80% of all findings carry a line number. Layout, line style and any opening note or summary are not scored.
