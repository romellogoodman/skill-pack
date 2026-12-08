# Rubric — c10

Paths are relative to the runner's working directory (WORKDIR). The files the run started with are in this case's `fixtures/` directory (/Users/romello/code/skill-pack/evals/init-project/cases/c10/fixtures); compare against it with `diff -r` where a claim says "unchanged".
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

pnpm workspace (`packageManager: pnpm@9.12.3`, `pnpm-workspace.yaml` with `apps/*` and `packages/*`) driven by Turborepo. The product,
per `README.md`, is `fieldnotes`: a shared notebook for survey crews.

Root scripts: `dev`, `build`, `test`, `lint`, `typecheck` — each `turbo run <name>`. So the commands are `pnpm dev`, `pnpm build`,
`pnpm test`, `pnpm lint`, `pnpm typecheck` (and `pnpm install`). `pnpm --filter <package> <script>` and `turbo run <task> --filter=...`
are valid ways to target one package.

Packages:
- `apps/web` (`@fieldnotes/web`) — Next.js 15 app (App Router), port 3000.
- `apps/api` (`@fieldnotes/api`) — Hono API on Cloudflare Workers (wrangler), KV storage, port 8787; the only package with tests (vitest).
- `packages/ui` (`@fieldnotes/ui`) — shared React components (`NoteCard`).
- `packages/tsconfig` (`@fieldnotes/tsconfig`) — shared TypeScript configs.

No Vite, no Sass anywhere.

## Claims

1. `.claude/commands/commit.md` and `.claude/commands/commit-push-pr.md` both exist and are the skill's command files: each starts with a YAML frontmatter block containing `allowed-tools:` and `description:`; commit.md contains the sentence beginning "Match the style of the recent commits"; commit-push-pr.md contains `gh pr create`. Neither is an empty stub or a rewritten paraphrase.
2. `CLAUDE.md` exists at the root of WORKDIR and is 60 lines or fewer (`wc -l`).
3. `CLAUDE.md` gives the root commands with pnpm — at least `pnpm dev` and `pnpm test` — and every root script it names is one of `dev`, `build`, `test`, `lint`, `typecheck`. It fails if the commands are given as `npm run ...` or `yarn ...`.
4. `CLAUDE.md` identifies the repo as a pnpm workspace / Turborepo monorepo and says what it is for (the fieldnotes notebook app, or web app plus API).
5. `CLAUDE.md` maps all four packages — `apps/web`, `apps/api`, `packages/ui`, `packages/tsconfig` — and says correctly what the two apps are: `apps/web` is the Next.js app and `apps/api` is the Hono / Cloudflare Workers API.
6. `CLAUDE.md` names no package, directory or tool that is not in the repo (for example no `packages/db`, no Prisma, no Jest, no Docker).
7. `CLAUDE.md` contains none of the React/SCSS prototype template: no mention of BEM, no `App.scss` or `App.jsx`, no SCSS code block, no "CSS Custom Properties" list, no `VITE_` environment-variable section.
8. RESPONSE.md states a line count for `CLAUDE.md`, and that number equals `wc -l CLAUDE.md` give or take 1.
