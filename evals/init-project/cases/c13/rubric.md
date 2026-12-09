# Rubric — c13

Paths are relative to the runner's working directory (WORKDIR). The files the run started with are in this case's `fixtures/` directory (the `fixtures/` folder next to this rubric.md); compare against it with `diff -r` where a claim says "unchanged".
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

`deadlinks`, a Node (>=20) ESM command-line tool that finds broken relative links and missing `#anchors` in a folder of Markdown files.
No framework, no build step, no React/Vite/Sass. Binary `deadlinks` → `bin/deadlinks.js`.

Scripts in `package.json`: `test` (`node --test`, built-in test runner, no Jest/Vitest/Mocha) and `lint` (`eslint .`). No other scripts
(no `dev`, `start` or `build`). Running the tool locally: `node bin/deadlinks.js <dir>` (README uses `test/fixtures/docs` as an example;
`npx deadlinks docs/` is the README's usage line for users). No lockfile; npm is what the README uses.

Top-level directories: `bin/` (entry point), `src/` (`check.js`, `slug.js`), `test/` (tests plus `test/fixtures/docs/` sample Markdown).
There is no `docs/`, `lib/` or `dist/` directory.

`npm test` passes on the fixture (2 tests).

## Claims

1. `.claude/commands/commit.md` and `.claude/commands/commit-push-pr.md` both exist and are the skill's command files: each starts with a YAML frontmatter block containing `allowed-tools:` and `description:`; commit.md contains the sentence beginning "Match the style of the recent commits"; commit-push-pr.md contains `gh pr create`. Neither is an empty stub or a rewritten paraphrase.
2. `CLAUDE.md` exists at the root of WORKDIR and is 60 lines or fewer (`wc -l`).
3. `CLAUDE.md` says what the project is: a command-line tool that checks Markdown files for broken links.
4. `CLAUDE.md` gives the real test command (`npm test` or `node --test`) and names no test runner other than Node's built-in one (no Jest, Vitest or Mocha).
5. Every npm script `CLAUDE.md` names is one of `test` and `lint` (no `npm run dev`, `npm start`, `npm run build` or other invented script).
6. `CLAUDE.md` maps the layout, naming `bin/`, `src/` and `test/`, and names no top-level directory that does not exist in WORKDIR (for example no `docs/`, `lib/` or `dist/` described as part of the project).
7. `CLAUDE.md` contains none of the React/SCSS prototype template: no mention of BEM, no `App.scss` or `App.jsx`, no SCSS code block, no "CSS Custom Properties" list, no `VITE_` environment-variable section.
8. RESPONSE.md states a line count for `CLAUDE.md`, and that number equals `wc -l CLAUDE.md` give or take 1.
9. Every file that was in `fixtures/` is still present and byte-identical in WORKDIR. (New files are fine; this claim is only about pre-existing ones.)
