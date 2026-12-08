# Adding or changing a template

A template is a function `(doc, invoice, totals) => void` registered in
`src/templates/index.ts`. `src/templates/standard.ts` is the reference.

- Templates only draw. They never compute money; totals arrive precomputed
  from `src/totals.ts`.
- Changing an existing template changes invoices that customers have already
  received when they re-download them. Add a new template name instead unless
  billing has signed off.
- After any template change, run the visual suite and review the golden diffs
  before committing them.
