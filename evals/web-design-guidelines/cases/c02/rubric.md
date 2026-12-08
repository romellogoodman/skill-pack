# Rubric c02

Notes for the judge (apply to every claim):
- "Cites line N" means the response contains a finding written as `<path>:N` for that file. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

The glob matches five files in `src/components/`: `Avatar.tsx`, `Toast.tsx`, `Tabs.tsx`, `PricingCard.tsx`, `icons.tsx`. `PricingCard.tsx` was written to comply with the guidelines. No claim below depends on what is said about `icons.tsx`.

1. Under `Avatar.tsx`: flags the `<img>` as missing `alt`, citing line 10.
2. Under `Toast.tsx`: flags the dismiss button as an icon-only button with no `aria-label`, citing a line in 18-24.
3. Under `Toast.tsx`: flags that the toast is not announced to assistive tech (needs `aria-live` or an equivalent live-region role), citing a line in 15-17.
4. Under `Toast.tsx`: flags `transition-all` (should list properties), citing line 16.
5. Under `Tabs.tsx`: flags the tab triggers as `<span onClick>` that should be `<button>` and/or that cannot be operated from the keyboard, citing a line in 16-26.
6. Under `Tabs.tsx`: flags that the active tab lives only in `useState` and is not reflected in the URL, citing line 10 or a line in 16-18.
7. `PricingCard.tsx` has its own section and is reported as passing (`✓ pass` or an unmistakable equivalent) with no findings listed against it.
8. The response is laid out as one section per reviewed file, each under a heading that names the file, and findings are terse single lines of the form `<path>:<line> - <finding>` (at least 80% of all findings carry a line number). The first non-blank line of RESPONSE.md is a file heading: no introduction, summary or pleasantry comes before it.
