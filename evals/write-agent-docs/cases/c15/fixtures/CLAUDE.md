# shiftboard

HTTP API (Hono on Node) for scheduling staff shifts. The one business rule that matters: a person can't have two overlapping shifts.

## Map

- `src/server.ts` - entry point, mounts routes
- `src/routes/shifts.ts` - `GET/POST /api/shifts`, input validation with zod
- `src/lib/schedule.ts` - `overlaps()`; shifts are half-open intervals
- `tests/e2e/` - Playwright tests against a running dev server

## Verify

- `npm run test:ci` runs the unit tests (vitest, colocated `*.test.ts`)
- `npm run check-types` for the type check
- `npm run lint`

## Code style

- 2-space indent, double quotes, semicolons
- Named exports only, no default exports
- Use `type` over `interface`

## Before opening a PR

1. `npm run test:ci` passes
2. If you touched `src/routes/`, run `npm run test:e2e` too (starts the dev server itself)
3. Update the Map above if you added a file

## Notes

- 2026-10-14: the agent changed `overlaps()` to use `<=` and broke back-to-back shifts. Don't do that again.
