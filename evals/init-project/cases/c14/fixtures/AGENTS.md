# AGENTS.md

`@harbor/money` is the money library the Harbor web and mobile apps share: arithmetic on amounts and
locale-aware formatting. Amounts are always integers in minor units (cents, pence, yen); never floats.

## Commands

- Install: `pnpm install`. pnpm only; CI rejects a `package-lock.json` or `yarn.lock`.
- Test: `pnpm test` (Vitest). One file: `pnpm test test/round.test.ts`.
- Typecheck: `pnpm typecheck`
- Lint and format: `pnpm lint` (Biome)
- Build: `pnpm build` (tsup, ESM + CJS + types into `dist/`)

## Layout

- `src/index.ts`: the public API. Anything not exported from here is internal and may change.
- `src/round.ts`, `src/format.ts`, `src/currencies.ts`: internals.
- `test/`: one Vitest file per module.
- `scripts/gen-currencies.mjs`: regenerates `src/currencies.ts` from the ISO 4217 table.

## Rules

- Every change a consumer could notice needs a changeset (`pnpm changeset`). CI fails a PR without one.
- No runtime dependencies. The package ships with zero and the mobile app's bundle budget depends on it.
- Default rounding is half-to-even (banker's rounding). `test/round.test.ts` pins it; do not change the default.
- `src/currencies.ts` is generated. Edit the script and run `pnpm gen:currencies`, never the file.
- Do not run `pnpm release`; publishing happens from CI on merge to main.
