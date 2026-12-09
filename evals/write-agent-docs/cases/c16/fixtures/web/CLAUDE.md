# web/ - pinpoint dashboard

React 19 + Vite + TypeScript. Talks to the Go API at `VITE_API_URL` (defaults to `http://localhost:8080`).

- `src/api/types.ts` is generated from `../server/openapi.yaml`. Never edit it by hand; change the spec and run `pnpm gen:api`.
- All API calls go through `src/api/client.ts`. Pages don't call `fetch` directly.
- Run `yarn test` and `pnpm typecheck` before saying a frontend change is done.
