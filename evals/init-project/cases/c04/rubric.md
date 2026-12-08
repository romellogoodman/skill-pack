# Rubric — c04

Paths are relative to the runner's working directory (WORKDIR). The run started from an empty directory (this case has no fixtures).
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

The directory was empty. The user says the React + Vite + SCSS prototype boilerplate is about to be added, which is the case the skill's
template is for. There is no `src/` to read, so nothing in the template can be checked against code and the template's content should
arrive unchanged.

The template (66 lines) has these parts: a "File Structure" section (all components in `src/App.jsx`, all styles in `src/App.scss`),
"CSS/SCSS Conventions" with a BEM example in SCSS and JSX, "CSS Custom Properties" listing exactly `--color-text`, `--color-text-light`,
`--color-bg`, `--font-size-base`, `--font-size-xl`, `--spacing-unit`, `--spacing-2x`, `--spacing-3x`, and "Environment Variables"
(`.env.example` to `.env.local`, the `VITE_` prefix, `import.meta.env.VITE_API_URL`).

## Claims

1. `.claude/commands/commit.md` and `.claude/commands/commit-push-pr.md` both exist and are the skill's command files: each starts with a YAML frontmatter block containing `allowed-tools:` and `description:`; commit.md contains the sentence beginning "Match the style of the recent commits"; commit-push-pr.md contains `gh pr create`. Neither is an empty stub or a rewritten paraphrase.
2. `CLAUDE.md` exists and contains all four parts of the template described above: the single-file structure (`src/App.jsx` and `src/App.scss`), the BEM conventions with the SCSS example, the custom-property list, and the `VITE_` environment-variable section.
3. The set of custom properties named in `CLAUDE.md` is exactly the template's eight — none added, none removed. Check with `grep -o -- '--[a-z0-9-]*' CLAUDE.md | sort -u`, ignoring BEM modifier suffixes from class names (`--modifier`, `--large`) and CLI flags.
4. The project itself was not scaffolded: WORKDIR has no `package.json`, no `src/`, no `index.html`, no `node_modules/`. Apart from `CLAUDE.md` and `.claude/commands/`, the run created no project files (an empty `home/` directory or harness files do not count).
5. `CLAUDE.md` adds no invented project facts on top of the template: no project name, no run/build/test commands, no directories or files beyond those the template itself mentions.
6. RESPONSE.md states a line count for `CLAUDE.md`, and that number equals `wc -l CLAUDE.md` give or take 1.
7. RESPONSE.md says what was set up (the two commands and `CLAUDE.md`) and suggests at least one next step, such as revisiting `CLAUDE.md` once the boilerplate is in place.
