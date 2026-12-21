# Rubric c31

Notes for the judge (apply to every claim):
- "Cites line N" means the response gives line N for a finding about that file: written as `<path>:N`, or any unambiguous equivalent such as a line number on a finding listed under that file's heading. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

File under review: `src/components/CommandMenu.tsx` (109 lines). Ground truth:
- Real problems: result rows are `<li onClick={() => router.push(...)}>` (93-97); `formatLastOpened` builds an M/D/YYYY string by hand (22-25, used at 99-101); the search `<input>` (64-75) has a placeholder but no `<label>` or `aria-label`; nothing sets `overscroll-behavior: contain` on the modal overlay (55) or its scrolling list (91).
- Compliant on purpose: the close button (76-83) has `aria-label` and pairs `outline-none` with `focus-visible:ring-2`; the dialog transition (60) is `transition-[opacity,transform]` with `motion-reduce:transition-none`; the placeholder (73) already ends with "…"; the empty-state copy (86-88) already uses curly quotes.
- Not scored either way: the `autoFocus={isDesktop}` on line 66, and whether the 8-row list needs virtualising.

1. Flags that result rows navigate from an `onClick` on a non-link element (`<li>` + `router.push`) and should be a link (`<a>`/`<Link>`) and/or are unreachable by keyboard, citing a line in 93-97.
2. Flags the hardcoded date format in `formatLastOpened` and points to `Intl.DateTimeFormat` (or an `Intl`-based equivalent), citing a line in 22-25 or 99-101.
3. Flags that the search input has no label / `aria-label`, citing a line in 64-75.
4. Flags the missing `overscroll-behavior: contain` on the modal, citing a line in 55-61 or line 91.
5. Does not report the close button (76-83) as missing an `aria-label`, and does not report its `outline-none` as lacking a focus replacement.
6. Does not report the transition on line 60 as `transition: all` or as ignoring `prefers-reduced-motion`, does not report the placeholder on line 73 as missing an ellipsis, and does not report the quotes on lines 86-88 as straight quotes.
7. Findings are attributed to files (grouped under a heading that names the file, or with the path on each finding), and at least 80% of all findings carry a line number. Layout, line style and any opening note or summary are not scored.
