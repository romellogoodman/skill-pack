# Rubric c35

Notes for the judge (apply to every claim):
- "Cites line N" means the response gives line N for a finding about that file: written as `<path>:N`, or any unambiguous equivalent such as a line number on a finding listed under that file's heading. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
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
8. Findings are attributed to files (grouped under a heading that names the file, or with the path on each finding), and at least 80% of all findings carry a line number. Layout, line style and any opening note or summary are not scored.
