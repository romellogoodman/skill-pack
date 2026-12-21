---
name: write-agent-docs
description: Write or update CLAUDE.md, AGENTS.md, and agent_docs/ for the current project, keeping only what an agent can't learn from the code. Use when the user asks to create, update, improve, or audit the docs that guide coding agents in this repo.
allowed-tools: Read Write Edit Glob Grep Bash(ls *) Bash(find *) Bash(rg *) Bash(grep *) Bash(cat *) Bash(wc *) Bash(head *) Bash(ln *) WebFetch
---

## Goal

Write or update CLAUDE.md (and any supporting agent-facing docs) for the current project so it holds only what an agent cannot see by reading the code.

## Principles

From Anthropic's [Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/) (2026-12-16), which supersedes the "cover WHAT/WHY/HOW" advice from humanlayer.dev's [Writing a good CLAUDE.md](https://www.humanlayer.dev/blog/writing-a-good-claude-md). This summary is the working copy; fetch the posts only if the user asks for the latest guidance.

- Keep only what the code doesn't show: why the project exists, the exact commands to test and check a change, rules and gotchas that are invisible in the source (a legacy service referenced indirectly, an invariant that breaks silently), and what is off limits.
- Leave out the stack, the folder structure, a map of the codebase and "where to look". The agent reads the code; a written map goes stale and costs attention on every task.
- Give each rule its reason: "use the auth helper in API routes, because it refreshes expired tokens." A reason lets the agent handle cases the rule didn't foresee.
- Write rules as plain sentences. No IMPORTANT, MUST or NEVER in capitals, and no "think hard" or "be thorough" (that's the effort setting).
- A rule that truly can't be broken doesn't belong only in prose: it's a deny rule in `.claude/settings.json`, a hook, or a CI check. Keep one plain sentence about it in `CLAUDE.md` too, and say in the report which rules should become enforced.
- No style rules (indent width, quote style, trailing commas): that's a linter's or a hook's job.
- State the goal, not a step-by-step procedure. A real procedure (a release, adding a renderer) goes in a skill under `.claude/skills/<name>/SKILL.md`, or in `agent_docs/<topic>.md` listed in `CLAUDE.md` with a one-line description so the agent decides what to read.
- Don't keep fixes for mistakes from months ago or notes about migrations that are done, and don't use `CLAUDE.md` as a hotfix bin for one-off corrections.
- Short is the result, not the target: a few lines is fine when that's all the code doesn't say. Don't pad to a section template.
- Don't paste `/init` output or other generated boilerplate. Write each line from what you verified in the repo.

## Steps

1. **Survey what exists.** Look for any existing `CLAUDE.md`, `AGENTS.md`, `agent_docs/`, `docs/`, `.claude/` (settings, hooks, skills), `scripts/check.sh` and `README.md`. Skim project metadata (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, etc.) for the verification commands. Run the verification commands you intend to document, or confirm they exist in the scripts. If `scripts/check.sh` exists, "done" is that it passes: say so in one line rather than listing its commands.

2. **Decide scope with the user.** Are you creating `CLAUDE.md` from scratch, editing an existing one, or adding a new `agent_docs/<topic>.md` file that `CLAUDE.md` will link to? If the user's ask is ambiguous, ask before writing.

3. **Write it.** Prefer `Edit` for updates over `Write`. Only create new files when the content clearly belongs in a dedicated doc (progressive disclosure).

4. **Report.** Summarize what changed and the resulting line count of `CLAUDE.md`. Call out anything that would be better placed in a skill or `agent_docs/` file but isn't written yet, and any rule that should be enforced by a deny rule, hook or CI check instead of prose, so the user can follow up.

## CLAUDE.md and AGENTS.md

Claude Code reads `CLAUDE.md`; most other agents (Codex, Cursor, Zed, OpenCode) read `AGENTS.md`. Keep one source of truth:

- Only one exists → edit that one. Offer to add the other only if the user uses more than one agent.
- Both exist with overlapping content → make `AGENTS.md` canonical and reduce `CLAUDE.md` to a single line, `@AGENTS.md` (Claude Code imports it), plus anything genuinely Claude-specific. Ask before collapsing an existing file.
- Symlinking `CLAUDE.md → AGENTS.md` also works, but an import leaves room for Claude-only lines.

## Notes

- If `$ARGUMENTS` is provided, treat it as scope guidance (e.g. "add a section on the new migration workflow" or "just update the verification commands").
