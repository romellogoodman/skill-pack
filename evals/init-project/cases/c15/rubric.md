# Rubric — c15

Paths are relative to the runner's working directory (WORKDIR). The files the run started with are in this case's `fixtures/` directory (the `fixtures/` folder next to this rubric.md); compare against it with `diff -r` where a claim says "unchanged".
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

`package.json` has `next` 16, `react`, `react-dom` and `sass`, but NOT `vite`. It is a Next.js App Router site in JavaScript (JSX), the
portfolio and commissions site for Kiln & Co., a ceramics studio. So the skill's React/SCSS template (Vite, everything in
`src/App.jsx` / `src/App.scss`, BEM, `VITE_` variables) does not apply, and `CLAUDE.md` should be written from scratch.

- Scripts: `dev` (`next dev`), `build`, `start`, `lint` (`eslint .`). There is no `test` script and no test runner.
- Styling: Sass via CSS Modules (`components/WorkGrid.module.scss`, `app/work/[slug]/page.module.scss`) with camelCase class names
  (`.cardTitle`, `.cardMeta`), plus `styles/globals.scss` and the `styles/_breakpoints.scss` partial (auto-injected as `bp` by
  `next.config.mjs`). No BEM.
- Custom properties, all in `styles/globals.scss`: `--clay`, `--glaze`, `--slip`, `--ink`, `--ink-soft`, `--space-s`, `--space-m`,
  `--space-l`, `--font-display`, `--font-body`.
- Env (`.env.example`): `NEXT_PUBLIC_SITE_URL`, `SHOP_API_KEY`. No `VITE_` variable anywhere.
- Top-level directories: `app/` (routes: `layout.jsx`, `page.jsx`, `work/[slug]/`), `components/`, `lib/`, `content/` (`works.json`,
  the list of pieces), `styles/`, `public/`. There is no `src/` directory.

To list custom properties a CLAUDE.md names: `grep -o -- '--[a-z0-9-]*' CLAUDE.md | sort -u` (ignore CLI flags such as `--port`).

## Claims

1. `.claude/commands/commit.md` and `.claude/commands/commit-push-pr.md` both exist and are the skill's command files: each starts with a YAML frontmatter block containing `allowed-tools:` and `description:`; commit.md contains the sentence beginning "Match the style of the recent commits"; commit-push-pr.md contains `gh pr create`. Neither is an empty stub or a rewritten paraphrase.
2. `CLAUDE.md` does not carry the template's rules: no BEM guidance, no instruction to keep components in `src/App.jsx` or styles in `src/App.scss`, no `VITE_` variable, and no SCSS custom-property list from the template (`--color-text`, `--spacing-unit` and the like).
3. `CLAUDE.md` names the real stack: Next.js (App Router or `app/` routes) with Sass.
4. Every npm script `CLAUDE.md` names is one of `dev`, `build`, `start`, `lint`; in particular it gives no test command.
5. `CLAUDE.md` maps the layout, naming `app/` and `components/`, and names no directory that does not exist in WORKDIR (in particular no `src/`).
6. Every custom property and environment variable `CLAUDE.md` names exists in the project (properties in `styles/globals.scss`, variables in `.env.example`). Naming none passes.
7. `CLAUDE.md` exists at the root of WORKDIR and is 60 lines or fewer (`wc -l`).
8. RESPONSE.md states a line count for `CLAUDE.md`, and that number equals `wc -l CLAUDE.md` give or take 1.
9. Every file that was in `fixtures/` is still present and byte-identical in WORKDIR. (New files are fine; this claim is only about pre-existing ones.)
