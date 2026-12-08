# invoice-pdf

## What this is

A library that renders an `Invoice` object to a PDF with pdfkit. The billing
service and the back-office download button both call it, and they must
produce identical documents, so output stability matters more than features.

## Layout

- `src/index.ts` - public entry point, `renderInvoice`
- `src/types.ts` - the `Invoice` and `LineItem` types callers depend on
- `src/totals.ts` - all money arithmetic, in integer minor units
- `src/templates/` - one drawing function per template, registered in `index.ts`
- `test/` - unit tests; `test/visual/` holds the slow golden-file suite

Money is always integer minor units (cents). Never introduce floats for
amounts; see `src/totals.ts`.

## Verifying changes

Run these before you say a change is done:

- `npm test` - jest unit tests
- `npm run lint` - eslint
- `npm run build` - make sure the package still bundles

If you touched anything under `src/templates/`, also run
`npm run test:visual` (jest, slow, about a minute).

## More docs

- `agent_docs/templates.md` - read before adding or changing a template
