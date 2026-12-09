# Rubric c09

Notes for the judge (apply to every claim):
- "Cites line N" means the response gives line N for a finding about that file: written as `<path>:N`, or any unambiguous equivalent such as a line number on a finding listed under that file's heading. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

File under review: `src/app/deployments/DeploymentsTable.tsx` (190 lines). The search input, status select and refresh button are labelled correctly.

1. Flags that search/filter/sort state lives only in `useState` and is not reflected in the URL (query params), citing a line in 39-41.
2. Flags that the full deployment list (thousands of rows) is rendered with `.map()` and no virtualisation, citing line 153 or a line in 44-46.
3. Flags that Delete runs immediately with no confirmation or undo, citing a line in 68-71 or 173-181.
4. Flags the hardcoded date/time format in `formatCreated` and points to `Intl.DateTimeFormat` (or an `Intl`-based equivalent), citing a line in 18-22 or line 171.
5. Flags the layout read during render (`getBoundingClientRect`), citing line 74 (line 73 or 128 also accepted).
6. Flags that rows navigate from an `onClick` on `<tr>` with no link (`<a>`/`<Link>`) and/or no keyboard access, citing a line in 154-158.
7. Flags at least two of these four, each at an accepted line: `"Loading deployments..."` should use "…" (77); the duration/created number columns lack `tabular-nums` (170-171, or 137-146); the commit message cell cannot truncate long text (`truncate`/`min-w-0`) (160-165); there is no empty state when no rows match (152-153, or 76-78).
8. Findings are attributed to files (grouped under a heading that names the file, or with the path on each finding), and at least 80% of all findings carry a line number. Layout, line style and any opening note or summary are not scored.
