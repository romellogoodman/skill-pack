# Rubric c08

Notes for the judge (apply to every claim):
- "Cites line N" means the response gives line N for a finding about that file: written as `<path>:N`, or any unambiguous equivalent such as a line number on a finding listed under that file's heading. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

`src/` holds five files: `src/types.ts`, `src/lib/api.ts`, `src/lib/format.ts`, `src/components/EmptyState.tsx`, `src/components/InvoiceRow.tsx`. `types.ts` and `api.ts` contain no UI and no user-facing copy; `EmptyState.tsx` was written to comply.

1. Under `src/lib/format.ts`: flags the hand-built date format in `formatDate` and points to `Intl.DateTimeFormat` (or an `Intl`-based equivalent), citing a line in 1-6.
2. Under `src/lib/format.ts`: flags the hand-built currency format in `formatMoney` and points to `Intl.NumberFormat` (or an `Intl`-based equivalent), citing a line in 8-11.
3. Under `InvoiceRow.tsx`: flags that delete runs immediately with no confirmation or undo, citing a line in 19-23 or 35-41.
4. Under `InvoiceRow.tsx`: flags the delete button as an icon-only button with no `aria-label`, citing a line in 35-41.
5. Under `InvoiceRow.tsx`: flags the `<tr onClick>` that navigates with `window.location` as needing a real link and/or as unreachable by keyboard, citing a line in 26-29.
6. All five files under `src/` have their own section in the response.
7. `src/types.ts`, `src/lib/api.ts` and `src/components/EmptyState.tsx` are each reported as passing (`✓ pass` or an unmistakable equivalent) with no findings listed against them.
8. Findings are attributed to files (grouped under a heading that names the file, or with the path on each finding), and at least 80% of all findings carry a line number. Layout, line style and any opening note or summary are not scored.
