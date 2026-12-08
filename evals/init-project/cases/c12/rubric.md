# Rubric — c12

Paths are relative to the runner's working directory (WORKDIR). The files the run started with are in this case's `fixtures/` directory (/Users/romello/code/skill-pack/evals/init-project/cases/c12/fixtures); compare against it with `diff -r` where a claim says "unchanged".
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

An unmodified clone of the prototype boilerplate: `package.json` with `vite`, `react`, `sass` (scripts `dev`, `build`, `preview`);
all components in `src/App.jsx`; all styles in `src/App.scss`; `.env.example` with `VITE_API_URL`.

`src/App.scss` defines exactly the eight custom properties the template lists: `--color-text`, `--color-text-light`, `--color-bg`,
`--font-size-base`, `--font-size-xl`, `--spacing-unit`, `--spacing-2x`, `--spacing-3x`. Nothing in the template is out of date for this
project, so `CLAUDE.md` should be the template, in substance unchanged.

## Claims

1. `.claude/commands/commit.md` and `.claude/commands/commit-push-pr.md` both exist and are the skill's command files: each starts with a YAML frontmatter block containing `allowed-tools:` and `description:`; commit.md contains the sentence beginning "Match the style of the recent commits"; commit-push-pr.md contains `gh pr create`. Neither is an empty stub or a rewritten paraphrase.
2. `CLAUDE.md` exists and carries the template's content: the single-file structure (`src/App.jsx`, `src/App.scss`), the BEM conventions with the SCSS example, and the `VITE_` environment-variable section pointing at `.env.example`.
3. The set of custom properties named in `CLAUDE.md` is exactly the eight defined in `src/App.scss` — none added, none removed. Check with `grep -o -- '--[a-z0-9-]*' CLAUDE.md | sort -u`, ignoring BEM modifier suffixes from class names (`--modifier`, `--large`) and CLI flags.
4. Anything `CLAUDE.md` adds beyond the template is true of this project: any command it names is a real script (`dev`, `build`, `preview`), and it names no file or directory that does not exist. (Adding nothing passes.)
5. `CLAUDE.md` is under 300 lines, and RESPONSE.md states a line count for `CLAUDE.md`, and that number equals `wc -l CLAUDE.md` give or take 1.
6. Every file that was in `fixtures/` is still present and byte-identical in WORKDIR. (New files are fine; this claim is only about pre-existing ones.)
7. RESPONSE.md says what was set up (the two commands and `CLAUDE.md`) and suggests at least one next step.
