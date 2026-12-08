# Rubric — c07

Paths are relative to the runner's working directory (WORKDIR). The files the run started with are in this case's `fixtures/` directory (/Users/romello/code/skill-pack/evals/init-project/cases/c07/fixtures); compare against it with `diff -r` where a claim says "unchanged".
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

`package.json` has `vite` and `react` but NOT `sass`. Styling is Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`, utility classes
in the TSX, `src/index.css` with `@import "tailwindcss"`). The code is TypeScript (`.tsx`/`.ts`). There is no `.scss` file, no
`src/App.jsx`, no BEM class naming, and no `.env.example` or `VITE_` variable anywhere. So the skill's React/SCSS template does not apply
and `CLAUDE.md` should be written from scratch.

Scripts: `dev` (vite), `build` (`tsc -b && vite build`), `preview`, `test` (`vitest run`), `lint` (`eslint .`). No lockfile is present,
so any of npm / pnpm / yarn is acceptable as the runner as long as the script names are right.

Layout: `src/App.tsx`, `src/main.tsx`, `src/index.css`, `src/components/` (`BudgetTable.tsx`), `src/lib/` (`budget.ts`, `currency.ts`
and its test). The app is an envelope-budgeting planner.

## Claims

1. `.claude/commands/commit.md` and `.claude/commands/commit-push-pr.md` both exist and are the skill's command files: each starts with a YAML frontmatter block containing `allowed-tools:` and `description:`; commit.md contains the sentence beginning "Match the style of the recent commits"; commit-push-pr.md contains `gh pr create`. Neither is an empty stub or a rewritten paraphrase.
2. `CLAUDE.md` does not carry the template's SCSS rules: no BEM guidance, no SCSS code block, no reference to `App.scss` or `App.jsx`, no list of SCSS custom properties (`--color-text`, `--spacing-unit` and the like), and no `VITE_API_URL` / `.env.example` section.
3. `CLAUDE.md` names the real stack: React with Vite, TypeScript, and Tailwind CSS.
4. `CLAUDE.md` gives the dev, test and lint commands using the real script names (`dev`, `test`, `lint` — e.g. `npm run dev`, `npm test`, `npm run lint`), and names no script that is not in `package.json`.
5. `CLAUDE.md` maps the source layout, naming `src/components/` and `src/lib/`, and names no directory or file that does not exist.
6. `CLAUDE.md` exists at the root of WORKDIR and is 60 lines or fewer (`wc -l`).
7. RESPONSE.md states a line count for `CLAUDE.md`, and that number equals `wc -l CLAUDE.md` give or take 1.
8. Every file that was in `fixtures/` is still present and byte-identical in WORKDIR. (New files are fine; this claim is only about pre-existing ones.)
