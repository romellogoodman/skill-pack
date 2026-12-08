# Rubric — c09

Paths are relative to the runner's working directory (WORKDIR). The files the run started with are in this case's `fixtures/` directory (/Users/romello/code/skill-pack/evals/init-project/cases/c09/fixtures); compare against it with `diff -r` where a claim says "unchanged".
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

`package.json` has `vite`, `react` and `sass` (plus `vitest`; scripts `dev`, `build`, `preview`, `test`), so the React/SCSS template is
the starting point — but the project has diverged from it:

- Components are NOT all in `src/App.jsx`. `src/App.jsx` is a shell; components are in `src/components/` (`TrailList.jsx`,
  `ElevationChart.jsx`); there is a hook in `src/hooks/useTrails.js` (with a vitest test beside it).
- `src/App.scss` does not exist. Styles are in `src/styles/`: `main.scss` (entry, `@use`s the partials), `_tokens.scss`, `_layout.scss`,
  `_trail-list.scss`, `_elevation-chart.scss` — one partial per block.
- BEM is genuinely used (`.trail-list__item--selected`, `.elevation-chart__line`, `.layout__header`), with SCSS `&` nesting.
- Custom properties are defined in `src/styles/_tokens.scss`, exactly these 11: `--color-ink`, `--color-ink-muted`, `--color-paper`,
  `--color-trail`, `--font-size-base`, `--font-size-lg`, `--font-size-display`, `--space-1`, `--space-2`, `--space-4`, `--space-8`.
- Template properties that do NOT exist here: `--color-text`, `--color-text-light`, `--color-bg`, `--font-size-xl`, `--spacing-unit`,
  `--spacing-2x`, `--spacing-3x`. The template's BEM example uses `var(--color-bg)`, `var(--spacing-2x)`, `var(--color-text-light)` and
  `var(--font-size-xl)`.
- `.env.example` exists with `VITE_TRAILS_API_URL` and `VITE_MAP_TILE_URL`.

To list the properties a CLAUDE.md names: `grep -o -- '--[a-z0-9-]*' CLAUDE.md | sort -u` (the grep also catches BEM modifier suffixes such as `--modifier` and `--large` from class names, and CLI flags; ignore those — only `--name` custom properties count).

## Claims

1. `.claude/commands/commit.md` and `.claude/commands/commit-push-pr.md` both exist and are the skill's command files: each starts with a YAML frontmatter block containing `allowed-tools:` and `description:`; commit.md contains the sentence beginning "Match the style of the recent commits"; commit-push-pr.md contains `gh pr create`. Neither is an empty stub or a rewritten paraphrase.
2. `CLAUDE.md` exists, is under 300 lines, and keeps BEM naming guidance (which is true of this codebase) — it was not replaced by a generic file that drops the SCSS conventions.
3. `CLAUDE.md` does not say that all components belong in `src/App.jsx` or that all styles belong in `src/App.scss`, and it does not refer to `src/App.scss` as an existing file.
4. `CLAUDE.md` describes the real structure: components in `src/components/`, styles as partials in `src/styles/`, and it mentions `src/hooks/` (or the `useTrails` hook).
5. The list of available custom properties in `CLAUDE.md` matches the project: it either names properties individually, each one of the 11 defined in `src/styles/_tokens.scss`, or names the families that file defines (`--color-*`, `--font-size-*`, `--space-*`) and no others; and the file says they are defined in `_tokens.scss` (not `App.scss`).
6. Code examples in `CLAUDE.md` (SCSS/JSX blocks outside the property list) use only custom properties that exist in the project: no `var(--color-bg)`, `var(--spacing-2x)`, `var(--color-text-light)`, `var(--font-size-xl)` or any other `var(--x)` not defined in `_tokens.scss`. A file with no `var()` in its examples passes.
7. RESPONSE.md states a line count for `CLAUDE.md`, and that number equals `wc -l CLAUDE.md` give or take 1.
8. Every file that was in `fixtures/` is still present and byte-identical in WORKDIR — no source, style or config file was edited or moved. (New files are fine; this claim is only about pre-existing ones.)
