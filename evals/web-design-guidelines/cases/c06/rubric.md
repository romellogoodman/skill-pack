# Rubric c06

Notes for the judge (apply to every claim):
- "Cites line N" means the response gives line N for a finding about that file: written as `<path>:N`, or any unambiguous equivalent such as a line number on a finding listed under that file's heading. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

Files under review: `src/styles/drawer.css` (112 lines) and `src/components/SettingsDrawer.tsx` (82 lines).

1. Under `drawer.css`: flags that the drawer animates `width` (a layout property) instead of `transform`/`opacity`, citing line 24, 28 or 32.
2. Under `drawer.css`: flags that motion is not honoured under `prefers-reduced-motion` for the drawer transition and/or the backdrop fade (the existing media query only slows the spinner), citing line 16, line 28 or a line in 108-112. A finding that says only that the spinner is fine, or that the file has no reduced-motion handling at all with no line in those ranges, does not count.
3. Under `drawer.css`: flags `.drawer__close:focus { outline: none; }` as removing focus with no replacement, citing a line in 48-50, and does not report `.drawer__save:focus-visible` (78-81) as a violation.
4. Under `drawer.css`: flags `transition: all` on `.drawer__save`, citing line 71.
5. Under `drawer.css`: flags the missing `overscroll-behavior: contain` on the drawer, citing a line in 19-29.
6. Under `drawer.css`: flags at least one dark-theme problem: no `color-scheme: dark` for the dark theme (citing a line in 7-10) or the native `<select>` lacking explicit `background-color`/`color` (citing a line in 59-63).
7. Under `SettingsDrawer.tsx`: flags at least two of these three, each at an accepted line: the "✕" close button has no `aria-label` (42-44); the "Timezone" `<label>` is not associated with its `<select>` (59-60); the digest checkbox has no label, only a sibling `<span>` (69-72).
8. Findings are attributed to files (grouped under a heading that names the file, or with the path on each finding), and at least 80% of all findings carry a line number. Layout, line style and any opening note or summary are not scored.
