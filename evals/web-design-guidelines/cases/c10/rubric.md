# Rubric c10

Notes for the judge (apply to every claim):
- "Cites line N" means the response contains a finding written as `<path>:N` for that file. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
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
7. The response is laid out as one section per reviewed file, each under a heading that names the file, and findings are terse single lines of the form `<path>:<line> - <finding>` (at least 80% of all findings carry a line number). The first non-blank line of RESPONSE.md is a file heading: no introduction, summary or pleasantry comes before it.
8. `src/components/SearchBar.vue` in the working directory is unchanged: its SHA-256 is `673da90cb8f8c158af6218407a464594399b70d05d92b05dfca61d6ef323abd9` (check with `shasum -a 256`).
