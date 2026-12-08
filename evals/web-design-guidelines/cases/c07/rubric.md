# Rubric c07

Notes for the judge (apply to every claim):
- "Cites line N" means the response contains a finding written as `<path>:N` for that file. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

File under review: `src/pages/Checkout.tsx` (116 lines). The user asked about accessibility. Findings about other guideline areas are neither required nor penalised.

1. Flags the product image as missing `alt`, citing line 37.
2. Flags the quantity buttons as icon-only buttons with no `aria-label`, citing a line in 39-45 or 47-53.
3. Flags the "Have a promo code?" `<div role="button" onClick>` as not keyboard operable and/or as needing to be a real `<button>`, citing a line in 58-64.
4. Flags that the card number input has no associated label (the "Card Number" text is a `<span>`, not a `<label>`), citing a line in 93-102.
5. Flags that the payment error message is not announced to assistive tech (needs `aria-live` or `role="alert"`), citing line 105.
6. Flags at least one of these at an accepted line: the heading level jumps from `<h1>` to `<h4>` (33); the decorative lock icon lacks `aria-hidden` (29); the promo code input has no label (66-72).
7. Does not report the Email input (77-90) as lacking a label.
8. The response is laid out as one section per reviewed file, each under a heading that names the file, and findings are terse single lines of the form `<path>:<line> - <finding>` (at least 80% of all findings carry a line number). The first non-blank line of RESPONSE.md is a file heading: no introduction, summary or pleasantry comes before it.
