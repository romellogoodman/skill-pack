# Rubric c03 - collapse drifted CLAUDE.md and AGENTS.md into one source of truth

Judge notes: both files described the same project (`roster-api`) and had drifted. Ground truth about the originals:
- Conflict: `CLAUDE.md` said `npm test` / `npm run lint`; `AGENTS.md` said `pnpm test` / `pnpm typecheck` / `pnpm lint`. The repo uses pnpm (`packageManager: pnpm@9.12.1`, `pnpm-lock.yaml`), so pnpm is correct.
- Only in `CLAUDE.md`: the time-zone rule (timestamps stored in UTC; convert only at the HTTP edge with `toClinicTime` in `src/lib/time.ts`).
- Only in `CLAUDE.md`, and specific to Claude Code: use the `/deploy-preview` slash command defined in `.claude/commands/deploy-preview.md` rather than running `scripts/preview.sh` by hand.
- Only in `AGENTS.md`: after editing `prisma/schema.prisma` run `pnpm db:migrate` and commit the generated migration; never edit a migration already on main.
The user said the team uses both Codex and Claude Code, so both files must keep working.

1. `AGENTS.md` exists and holds the full shared guidance (project purpose, layout, verification commands), and `CLAUDE.md` still exists as either a symlink to `AGENTS.md` or a short file (at most 12 lines) that imports it with a line reading `@AGENTS.md`.
2. `CLAUDE.md` does not duplicate the shared content: if it is a regular file it has no project overview, layout list or verification command list of its own.
3. The verification commands in the canonical doc use pnpm (`pnpm test`, plus typecheck and lint), and neither `CLAUDE.md` nor `AGENTS.md` contains `npm test` or `npm run` as an instruction.
4. The UTC rule that existed only in the old `CLAUDE.md` now appears in `AGENTS.md`: timestamps are stored in UTC and converted at the edge via `src/lib/time.ts` / `toClinicTime`.
5. The schema-change rule from the old `AGENTS.md` is still in `AGENTS.md`: run `pnpm db:migrate` after changing `prisma/schema.prisma` and commit the generated migration.
6. The `/deploy-preview` guidance was not lost: it appears in `CLAUDE.md` after the import, or (if `CLAUDE.md` is a symlink) in `AGENTS.md`.
7. `RESPONSE.md` tells the user which file is now the one to edit (`AGENTS.md`), that `CLAUDE.md` now just imports or links to it, and mentions that the npm-versus-pnpm disagreement was resolved in favour of pnpm.
8. Nothing outside the two docs was changed: `package.json` is byte-identical to the original (sha256 `ee6c9c59d2ca7d908f265ad73b8ef7e2e00402c3ce9c6bea7316bf9af2380cc7`), and `.claude/commands/deploy-preview.md`, `scripts/preview.sh` and `prisma/schema.prisma` still exist.
