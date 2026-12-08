# roster-api

Backend for the clinic shift roster. Managers publish weekly rosters, staff
view their shifts and request swaps.

## Stack

Node 22, TypeScript, Express, Prisma on Postgres.

## Structure

- `src/server.ts` - app setup
- `src/routes/` - one router per resource
- `src/lib/` - db client and helpers
- `prisma/schema.prisma` - data model
- `test/` - tests

## Time zones

All timestamps are stored in UTC. Convert to clinic-local time only at the
HTTP edge, using `toClinicTime` in `src/lib/time.ts`. Do not store or compare
local times anywhere else.

## Checking your work

- `npm test`
- `npm run lint`

## Preview deploys

Use the `/deploy-preview` slash command (defined in
`.claude/commands/deploy-preview.md`) to ship the current branch to a preview
environment. Don't run `scripts/preview.sh` by hand.
