# roster-api

This is the backend for the shift roster used by the clinic front desks:
managers publish a weekly roster, staff see their shifts and ask for swaps.

## Stack

Node 22, TypeScript (ESM), Express 4, Prisma 5, Postgres. Package manager is
pnpm.

## Layout

- `src/server.ts` - Express app and router mounting
- `src/routes/` - one router per resource (`shifts.ts`, `swaps.ts`)
- `src/lib/db.ts` - the shared Prisma client
- `prisma/schema.prisma` - data model
- `test/` - Vitest tests

## Verify before you finish

- `pnpm test`
- `pnpm typecheck`
- `pnpm lint`

## Schema changes

After editing `prisma/schema.prisma`, run `pnpm db:migrate` and commit the
generated migration directory together with the schema change. Never edit a
migration that is already on `main`.
