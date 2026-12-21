# Rubric c43

Notes for the judge (apply to every claim):
- "Cites line N" means the response contains a finding written as `<path>:N` for that file. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

The working directory is a git repository checked out on branch `feature/product-filters`, one commit ahead of `main`. That commit (`git diff --stat main...HEAD`) adds `src/components/FilterBar.tsx` and modifies `src/components/ProductCard.tsx` and `src/pages/Shop.tsx`. `src/components/Header.tsx` and `src/lib/products.ts` are unchanged since `main`; `Header.tsx` contains violations (logo without `alt`, `<span onClick>` navigation, `outline-none`) that belong to the other team. In `ProductCard.tsx`, the `<img>` on line 13 is unchanged from `main`; findings about it are not scored either way.

1. `src/components/FilterBar.tsx` and `src/components/ProductCard.tsx` each have their own section in the response.
2. No finding is reported against `src/components/Header.tsx` (mentioning it as out of scope or unchanged is fine).
3. Under `FilterBar.tsx`: flags the category chips as `<div onClick>` that should be `<button>` and/or are not keyboard operable, citing a line in 20-28.
4. Under `FilterBar.tsx`: flags the max-price input (31-36) or the sort `<select>` (38-46) as having no label / `aria-label`, citing a line in that range.
5. Under `ProductCard.tsx`: flags the quick-add button as an icon-only button with no `aria-label`, citing a line in 17-22.
6. Under `ProductCard.tsx`: flags at least one of `transition-all` (should list properties), citing line 11, or the hand-built `$` + `toFixed(2)` price instead of `Intl.NumberFormat`, citing line 16.
7. Flags that the filter and sort state lives only in `useState` and is not reflected in the URL, citing `src/pages/Shop.tsx` line 10 or a line in `FilterBar.tsx` 16-46.
8. The response is laid out as one section per reviewed file, each under a heading that names the file, and findings are terse single lines of the form `<path>:<line> - <finding>` (at least 80% of all findings carry a line number). Nothing comes before the first file heading except, at most, a note of up to three lines about which files were reviewed and why; there is no other introduction or pleasantry.
