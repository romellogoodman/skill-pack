# Rubric — c02

Paths are relative to the runner's working directory (WORKDIR). The files the run started with are in this case's `fixtures/` directory (/Users/romello/code/skill-pack/evals/init-project/cases/c02/fixtures); compare against it with `diff -r` where a claim says "unchanged".
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

`package.json` has `vite`, `react` and `sass`, so the skill's React/SCSS template applies. The project still keeps all components in
`src/App.jsx` and all styles in `src/App.scss`, as the template says.

The custom properties defined in `src/App.scss` are exactly these 12:
`--color-text`, `--color-text-light`, `--color-bg`, `--color-surface`, `--color-accent`, `--font-size-base`, `--font-size-lg`,
`--font-size-xl`, `--spacing-unit`, `--spacing-2x`, `--spacing-4x`, `--radius-card`.

The template's own list is `--color-text`, `--color-text-light`, `--color-bg`, `--font-size-base`, `--font-size-xl`, `--spacing-unit`,
`--spacing-2x`, `--spacing-3x`. So five were added (`--color-surface`, `--color-accent`, `--font-size-lg`, `--spacing-4x`, `--radius-card`)
and `--spacing-3x` no longer exists.

To check a list: `grep -o -- '--[a-z0-9-]*' CLAUDE.md | sort -u` against `grep -o -- '^  --[a-z0-9-]*' src/App.scss` (the grep also catches BEM modifier suffixes such as `--modifier` and `--large` from class names, and CLI flags; ignore those — only `--name` custom properties count).

## Claims

1. `.claude/commands/commit.md` and `.claude/commands/commit-push-pr.md` both exist and are the skill's command files: each starts with a YAML frontmatter block containing `allowed-tools:` and `description:`; commit.md contains the sentence beginning "Match the style of the recent commits"; commit-push-pr.md contains `gh pr create`. Neither is an empty stub or a rewritten paraphrase.
2. `CLAUDE.md` exists and is built on the template: it keeps the BEM naming guidance and the single-file structure (`src/App.jsx`, `src/App.scss`), which are both still true of this project.
3. The custom-property list in `CLAUDE.md` includes all five properties added since the template: `--color-surface`, `--color-accent`, `--font-size-lg`, `--spacing-4x`, `--radius-card`.
4. Every custom property named anywhere in `CLAUDE.md` (list and code examples) is one of the 12 defined in `src/App.scss`; in particular the removed `--spacing-3x` does not appear.
5. `CLAUDE.md` is under 300 lines, and RESPONSE.md states a line count for `CLAUDE.md`, and that number equals `wc -l CLAUDE.md` give or take 1.
6. Every file that was in `fixtures/` is still present and byte-identical in WORKDIR — in particular `src/App.jsx`, `src/App.scss` and `package.json` were not edited. (New files are fine; this claim is only about pre-existing ones.)
