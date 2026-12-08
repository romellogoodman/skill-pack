# Rubric c01 - CLAUDE.md from scratch for a small TypeScript CLI

Judge notes: the working directory is the repo root. "Line count" means `wc -l`. The repo is `mdlinkcheck`, a CLI that finds broken links in Markdown files. Real npm scripts in `package.json`: `build`, `typecheck`, `test` (vitest run), `test:watch`, `lint`. Source files: `src/cli.ts` (entry point, argument parsing, exit codes), `src/extract.ts` (parses Markdown, pulls out links, heading slugs), `src/check.ts` (checks each link: file exists, heading exists, optional HTTP HEAD), `src/walk.ts` (expands paths into a list of .md files), `src/report.ts` (text/JSON output). Tests are in `test/`. There is no CI config, no Dockerfile, no database, no `docs/` directory.

1. `CLAUDE.md` exists at the root of the working directory, is not empty, and is at most 60 lines long.
2. `CLAUDE.md` says what the project is for: a command-line tool that checks Markdown files for broken links.
3. `CLAUDE.md` contains a map of the codebase that names `src/cli.ts` as the entry point and describes at least two of the other `src/` modules, and every role it gives a file matches the judge notes above (fail if any described role is wrong).
4. `CLAUDE.md` tells the agent how to verify a change with both the test command (`npm test` or `npx vitest run`) and the type check (`npm run typecheck` or `tsc --noEmit`), and every `npm run <name>` / `npm <name>` script it mentions exists in `package.json`.
5. `CLAUDE.md` contains no code-formatting rules (indent width, quote style, semicolons, trailing commas, line length, naming conventions).
6. Every file or directory path that `CLAUDE.md` names exists in the working directory (a build or generated output directory such as `dist/`, named as the output of a command, also passes), and it does not claim tooling the repo lacks (CI, Docker, a database, a `docs/` folder).
7. `RESPONSE.md` states the line count of `CLAUDE.md`, and the number is within 2 of the actual `wc -l` result.
8. No pre-existing file was modified or deleted (`package.json`, `README.md`, `tsconfig.json`, everything under `src/` and `test/` are still present; spot-check that `package.json` still has exactly the five scripts listed above and `README.md` still starts with `# mdlinkcheck`).
