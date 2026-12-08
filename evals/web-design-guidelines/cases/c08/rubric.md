# Rubric c08

Notes for the judge (apply to every claim):
- "Cites line N" means the response contains a finding written as `<path>:N` for that file. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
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
8. The response is laid out as one section per reviewed file, each under a heading that names the file, and findings are terse single lines of the form `<path>:<line> - <finding>` (at least 80% of all findings carry a line number). The first non-blank line of RESPONSE.md is a file heading: no introduction, summary or pleasantry comes before it.
