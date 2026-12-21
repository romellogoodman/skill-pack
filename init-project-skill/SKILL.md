---
name: init-project
description: Bootstrap a new project with CLAUDE.md and .claude/commands (commit, commit-push-pr) from the prototype-boilerplate, keeping CLAUDE.md to what the code doesn't show
allowed-tools: Bash(mkdir *) Bash(cp *) Bash(ls *) Bash(cat *) Read Write Edit Glob Grep
---

# Init Project

Set up `CLAUDE.md` and `.claude/commands/` in the current working directory. Everything needed ships in this skill's directory:

```
CLAUDE.md           the prototype-boilerplate's CLAUDE.md (React 19 + Vite + SCSS, BEM) — a template for that stack only
commit.md           /commit command
commit-push-pr.md   /commit-push-pr command
```

## Principles

From Anthropic's [Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/) (2026-12-16):

- `CLAUDE.md` holds only what the code doesn't show: why the project exists, the exact commands to run and check a change, and rules invisible in the source, each with its reason ("X, because Y").
- No stack description, folder structure or directory map: the agent reads the code, and a map goes stale.
- Plain sentences, no IMPORTANT/MUST/NEVER in capitals. A rule that truly can't be broken belongs in a deny rule, hook or CI check as well.
- No style rules (that's the linter's job), no step-by-step procedures (those go in a skill), no `/init` boilerplate.

For anything beyond a first draft (auditing, `AGENTS.md`, `agent_docs/`), use the `write-agent-docs` skill.

## Steps

1. **Install the commands.** `mkdir -p .claude/commands`, then copy `commit.md` and `commit-push-pr.md` from this skill's directory into it. If a command file with the same name already exists, ask before overwriting.

2. **Identify the stack.** Look for `package.json`, `Cargo.toml`, `pyproject.toml`, `go.mod`, etc. If `$ARGUMENTS` is provided, treat it as context (e.g. "this is a Python FastAPI project").

3. **Write `CLAUDE.md`.** If one already exists, ask before replacing it.
   - **Prototype-boilerplate stack** (`package.json` with `vite`, `react` and `sass`, or an empty directory the user is about to fill with the boilerplate): copy this skill's `CLAUDE.md`, then update the custom-property list if it differs from what's actually in `src/App.scss`.
   - **Any other stack:** don't use the template — its React/BEM rules would apply to nothing. Write a short `CLAUDE.md` from scratch following the principles above: one line on what the project is, the real run/test/build commands (read them from the manifest), and any rule the user states, with its reason. No directory map.

4. **Report** what was set up, the line count of `CLAUDE.md`, and suggest next steps (e.g. "review CLAUDE.md and tailor it further").

## Notes

- `CLAUDE.md`, `commit.md` and `commit-push-pr.md` are copies of `~/code/prototype-boilerplate`'s files, except that `commit.md` here follows the repo's existing commit style rather than always using conventional prefixes. When the boilerplate changes, re-copy them.
