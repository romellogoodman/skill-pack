# pantry-api

REST API behind the food bank's stock-taking tablets. Express 5 + TypeScript, SQLite
through better-sqlite3. Volunteers scan items in and out; the API keeps the counts.

## Commands

- `npm run dev` — server on :4000 with reload
- `npm test` — vitest; uses an in-memory database, no setup needed
- `npm run build` — typecheck and emit to `dist/`
- `npm run db:seed` — fill `pantry.db` with the sample stock list

## Things that bite

- Never edit anything in `src/generated/`. It is rebuilt from `openapi.yaml` by
  `npm run codegen`; change the YAML and regenerate.
- Quantities are integers in the item's base unit (grams or pieces). There are no
  floats anywhere in the schema on purpose.
- The tablets cache responses for a day. A change to a response shape needs a bump of
  `API_VERSION` in `src/app.ts` or the old tablets will show stale fields.

## Layout

- `src/routes/` — one file per resource
- `src/db/` — connection, schema, seed
- `src/generated/` — OpenAPI types (generated)
- `test/` — API tests with supertest

Written by Imani, March 2026. Ask her before changing the "things that bite" list.
