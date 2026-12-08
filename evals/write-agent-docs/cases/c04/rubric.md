# Rubric c04 - scoped update: only the verification commands

Judge notes: the user asked to update only the verification commands in `CLAUDE.md` after a move from npm + jest to pnpm + vitest, and to leave the rest alone. Real scripts in `package.json`: `build`, `typecheck`, `test` (vitest run), `test:watch`, `test:visual`, `lint`. The original file was 33 lines; its "Verifying changes" section was lines 20-30 and read:

```
## Verifying changes

Run these before you say a change is done:

- `npm test` - jest unit tests
- `npm run lint` - eslint
- `npm run build` - make sure the package still bundles

If you touched anything under `src/templates/`, also run
`npm run test:visual` (jest, slow, about a minute).
```

The original text outside that section is reproduced here so it can be compared. Lines 1-19:

```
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

```

and the last three lines:

```
## More docs

- `agent_docs/templates.md` - read before adding or changing a template
```

1. The verification section of `CLAUDE.md` now gives pnpm commands for test, lint and build (`pnpm test`, `pnpm lint`, `pnpm build`, or the `pnpm run <name>` forms), and the strings `npm test` and `npm run` no longer appear anywhere in the file except as part of `pnpm`.
2. The word `jest` no longer appears anywhere in `CLAUDE.md` (case-insensitive), including in the sentence about the visual suite.
3. The new typecheck script is documented in the verification section (`pnpm typecheck` or `pnpm run typecheck`).
4. The slow visual suite is still documented as something to run after touching `src/templates/`, now as `pnpm test:visual` (or `pnpm run test:visual`).
5. Every pnpm script named in `CLAUDE.md` exists in `package.json`.
6. The "What this is", "Layout" and "More docs" sections are unchanged: every line of the original text reproduced above is still present verbatim in `CLAUDE.md`, and no new sections were added.
7. No other file was created or changed: there is no `AGENTS.md`, `agent_docs/` contains only `templates.md`, and its sha256 is `6032c69a01c0278b3217c5300642adad43764db86931ca86cd7be84c595a1d00`.
8. `RESPONSE.md` says what was changed and states the resulting line count of `CLAUDE.md`, within 2 of the actual `wc -l` result.
