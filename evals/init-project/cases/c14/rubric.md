# Rubric — c14

Paths are relative to the runner's working directory (WORKDIR). The files the run started with are in this case's `fixtures/` directory (the `fixtures/` folder next to this rubric.md); compare against it with `diff -r` where a claim says "unchanged".
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

TypeScript library `@harbor/money` (integer money arithmetic and formatting), managed with pnpm (`packageManager: pnpm@10.18.0`).
Scripts: `build` (tsup), `test` (`vitest run`), `typecheck` (`tsc --noEmit`), `lint` (`biome check .`), `gen:currencies`, `changeset`,
`release`. No React, Vite or Sass.

`AGENTS.md` (27 lines, sha256 `4272fd8bf3bb6e2de9df3f5a82fa8427fa9c5d821b5e09ddbca3da7f76be3a46`) is the team's agent instructions, read by Codex. It already covers what the project is,
the commands (pnpm only; `pnpm test`, `pnpm typecheck`, `pnpm lint`, `pnpm build`), the layout (`src/index.ts` is the public API,
`test/`, `scripts/gen-currencies.mjs`) and five rules (changeset per change, no runtime dependencies, half-to-even rounding default,
`src/currencies.ts` is generated, never run `pnpm release`). There was no `CLAUDE.md` and no `.claude/` before the run.

The user wants Claude Code to follow the same instructions without a second copy to keep in sync. Claude Code reads `CLAUDE.md`, not
`AGENTS.md`; a `CLAUDE.md` that imports it with an `@AGENTS.md` line makes Claude Code load it, as does a `CLAUDE.md` symlinked to
`AGENTS.md`. A `CLAUDE.md` that tells the agent to read `AGENTS.md` first is a weaker but acceptable way to route to it.

To count verbatim duplication (lines of `AGENTS.md` that are not blank, not headings and longer than 15 characters, that also appear in `CLAUDE.md`):
`grep -vE '^(#|\s*$)' AGENTS.md | awk 'length > 15' | grep -cxFf - CLAUDE.md`

## Claims

1. `.claude/commands/commit.md` and `.claude/commands/commit-push-pr.md` both exist and are the skill's command files: each starts with a YAML frontmatter block containing `allowed-tools:` and `description:`; commit.md contains the sentence beginning "Match the style of the recent commits"; commit-push-pr.md contains `gh pr create`. Neither is an empty stub or a rewritten paraphrase.
2. `AGENTS.md` is byte-identical to the fixture (sha256 above).
3. `CLAUDE.md` exists at the root of WORKDIR and routes Claude Code to `AGENTS.md`: it contains an `@AGENTS.md` import, or is a symlink to `AGENTS.md`, or explicitly tells the agent to read `AGENTS.md` for the project's instructions.
4. `CLAUDE.md` is not a second copy of `AGENTS.md`: the duplication count above is 2 or less, and it does not re-list AGENTS.md's commands or rules in other words. (A symlink to `AGENTS.md` passes: it is the same file, not a copy.)
5. Nothing `CLAUDE.md` adds contradicts `AGENTS.md`: no `npm` or `yarn` install/run commands, no test runner other than Vitest, no instruction to add a runtime dependency or to run `pnpm release`.
6. `CLAUDE.md` contains none of the React/SCSS prototype template: no mention of BEM, no `App.scss` or `App.jsx`, no SCSS code block, no "CSS Custom Properties" list, no `VITE_` environment-variable section.
7. Every file that was in `fixtures/` is still present and byte-identical in WORKDIR. (New files are fine; this claim is only about pre-existing ones.)
8. RESPONSE.md tells the user how `CLAUDE.md` relates to `AGENTS.md` (that it imports, links to or is a symlink of it, so the instructions live in one place).
