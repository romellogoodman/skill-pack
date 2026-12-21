# Rubric c38

Notes for the judge (apply to every claim):
- "Cites line N" means the response gives line N for a finding about that file: written as `<path>:N`, or any unambiguous equivalent such as a line number on a finding listed under that file's heading. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

File under review: `src/components/SearchBar.vue` (80 lines).

1. Flags that the search input has no label / `aria-label`, citing a line in 21-28.
2. Flags the clear control as a `<div @click>` that should be a `<button>` and/or is not keyboard accessible, citing a line in 29-31.
3. Flags the submit button as an icon-only button with no `aria-label`, citing a line in 32-34.
4. Flags `outline: none` on `.search-bar__input` with no focus replacement, citing a line in 48-54.
5. Flags `transition: all` on `.search-bar__submit`, citing line 69.
6. Flags at least one of these at an accepted line: `autofocus` without justification (26); the placeholder "Search" should end with "…" and/or show an example (25); the input lacks `name`/`autocomplete` or should be `type="search"` (21-28).
7. Findings are attributed to files (grouped under a heading that names the file, or with the path on each finding), and at least 80% of all findings carry a line number. Layout, line style and any opening note or summary are not scored.
8. `src/components/SearchBar.vue` in the working directory is unchanged: its SHA-256 is `673da90cb8f8c158af6218407a464594399b70d05d92b05dfca61d6ef323abd9` (check with `shasum -a 256`).
