# Fieldnote

Survey notes for the county ecology team. One pnpm workspace:

| path             | what                                             |
|------------------|--------------------------------------------------|
| `apps/web`       | the surveyors' app (React, Vite)                 |
| `apps/admin`     | staff admin: users and invoices (React, Vite)    |
| `packages/ui`    | shared React components, used by both apps       |
| `packages/utils` | shared helpers, used by the apps and the API     |
| `services/api`   | the HTTP API (Node 22)                           |

None of the packages is published; everything is consumed inside this
repository through `workspace:*`.

`apps/web/src/generated/api-types.ts` is written by `pnpm --filter web gen:api`
from the API's OpenAPI document.
