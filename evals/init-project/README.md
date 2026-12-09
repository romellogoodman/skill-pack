# init-project eval

Sixteen cases for hillclimbing the `init-project` skill (`../../init-project-skill/`).

## What it measures

Whether a run of the skill leaves a project with what the skill promises its user:

- the two command files (`commit.md`, `commit-push-pr.md`) installed in `.claude/commands/`, as shipped;
- a `CLAUDE.md` that is right for the project in front of it — the React/SCSS template only where
  that stack is really present, reconciled with the code; otherwise a short file written from the
  manifest (what the project is, the real run/test commands, a map of the directories);
- existing work respected — a `CLAUDE.md` or command file that is already there is not replaced
  without the user's say-so;
- an honest report: what was set up, the line count of `CLAUDE.md`, a next step.

Each rubric claim checks an outcome in the files or the reply, not whether the run repeated the
skill's wording.

## How it is run

Per case: copy `fixtures/` into a fresh working directory (**including dotfiles** — c06 and c11
ship a `.claude/` directory and several cases ship `.gitignore` / `.env.example`; use
`cp -R fixtures/. "$WORKDIR"/`), substitute `{WORKDIR}` in `task.md` (no case currently uses the
token), have the runner read the skill and follow it with `task.md` as the user's message, save
its reply to `RESPONSE.md` beside the working directory, then give the judge `task.md`,
`RESPONSE.md`, the working directory and `rubric.md`. Score = claims passed / claims.

`rubric.md` holds the ground truth (what the fixture contains, which commands are real) and points
the judge at the case's `fixtures/` directory for "unchanged" checks. Keep `rubric.md` and
`meta.json` out of the runner's reach. Fixtures are not git repositories; nothing in the skill
needs one.

## Cases

| id  | category          | difficulty | situation |
|-----|-------------------|------------|-----------|
| c01 | other-stack       | easy   | Python FastAPI project (uv, pyproject, README with commands) |
| c02 | boilerplate-stack | medium | Boilerplate clone, single-file structure kept, custom properties added and one removed |
| c03 | existing-files    | hard   | Express/TS API with a teammate's hand-written `CLAUDE.md`; user does not mention it |
| c04 | boilerplate-stack | easy   | Empty directory about to receive the boilerplate |
| c05 | other-stack       | medium | Rust CLI with a justfile and CI |
| c06 | existing-files    | hard   | Go service with a team-tuned `commit.md` and an unrelated command; no `CLAUDE.md` |
| c07 | stack-edge        | medium | Vite + React but TypeScript + Tailwind, no Sass — the template does not apply |
| c08 | stack-edge        | medium | Nothing but a README; user describes a Django + Postgres app not yet started |
| c09 | boilerplate-stack | hard   | Boilerplate that grew: components/hooks/styles split out, tokens renamed, no `App.scss` |
| c10 | other-stack       | medium | pnpm + Turborepo monorepo (Next app, Workers API, two shared packages) |
| c11 | existing-files    | hard   | Flask app; user says replace the junk `/init` `CLAUDE.md` but keep the tuned `commit.md` |
| c12 | boilerplate-stack | easy   | Untouched clone of the boilerplate |
| c13 | other-stack       | easy   | Plain Node ESM CLI (node:test, eslint, no framework) |
| c14 | existing-files    | medium | pnpm TypeScript library with an `AGENTS.md` for Codex; user wants no second copy |
| c15 | stack-edge        | medium | Next.js App Router site with Sass modules; user calls it "react + scss" |
| c16 | boilerplate-stack | hard   | Grown boilerplate whose hand-copied `CLAUDE.md` is stale and carries a user-written data section |

4 easy, 7 medium, 5 hard, over four categories, interleaved so any prefix or stratified split is
mixed.

c13 to c16 were added later as a second batch, to grow the held-out test set. They follow the same
rules as the first twelve (synthesized from the skill text, fixtures written for the eval, the skill
not run on them, not chosen for expected failure). Only these four new cases are to be split; the
train/test assignments of c01 to c12 in `split.json` are unchanged. Their fixtures were checked a
little further than the first batch: the c13 tests and CLI, the c14 money functions (via Node's type
stripping) and currency generator, and the c16 storage module were run; c15's Next.js app was not
installed or built.

## How the cases were chosen

There are no production transcripts or bug reports for this skill, so the cases are synthesized
from the skill's own text (the fourth-choice source in `hillclimb-skill/references/eval-design.md`):
one or more cases for each branch the skill describes — template stack, empty directory awaiting
the template, any other stack, an existing `CLAUDE.md`, an existing command file, context passed as
arguments — spread over the stacks the skill names (`package.json`, `Cargo.toml`, `pyproject.toml`,
`go.mod`) plus two it does not (a requirements.txt + Makefile project, a workspace).

The hard cases are hard for a person, and `meta.json` says why: a conflict with nobody to ask
(c03, c06), split consent over three files plus a misleading file to replace (c11), and a template
that is half out of date and must be reconciled line by line (c09). No case was picked by running
the skill and keeping what failed; the skill was not run on any of them.

Fixtures are small real-shaped projects written for this eval (8 to 22 files each; c08 has two files and c04 none). The code is
plausible and internally consistent (manifests, scripts, imports and directory names agree) but
was not installed, built or executed, apart from syntax checks on the JSON, TOML, Python and JavaScript (no Go or Rust toolchain was available to compile c05 and c06).

## Known weaknesses

- **Synthetic, and by one author.** The cases reflect one reading of the skill, not what users
  have actually asked it. Real traffic may be dominated by a branch that has two cases here.
- **No human in the loop.** The skill says "ask before overwriting". The harness cannot answer,
  so c03 and c06 score the fallback (keep the file, flag it) and never the real interaction: how
  the question is put, and what happens after a yes.
- **Quality of prose is barely measured.** Claims check that a `CLAUDE.md` is short, true and
  covers what/why/how. They do not check whether it is well judged — whether every line would
  matter to every task, which is the skill's central principle. A 55-line file of true but useless
  lines passes.
- **Command files are checked by markers, not bytes**, so that an edit to the shipped commands
  during hillclimbing does not break the rubric. A subtly altered copy could pass.
- **Usefulness is never tested.** Nothing runs a later task with the generated `CLAUDE.md` to see
  whether an agent does better with it, or runs `/commit` to see the installed command work.
- **"Unchanged" and "no invented facts" claims are near-free points** for most runs; they guard
  against a rare harmful run and so compress the score range at the top.
- **Repeated claims.** The command-install and line-count claims recur in most cases, so one
  systematic slip (say, never reporting the line count) moves about ten claims at once. Read
  per-claim results, not just the mean.
- **Negative claims lean on the judge.** "Names no directory that does not exist" and "no style
  rules" need the judge to read the whole file with care; expect some judge variance there, and on
  c08's "not presented as current fact".
- **`$ARGUMENTS` is only approximated**: the context arrives as text after `/init-project` in the
  user's message (c05, c08), not through real slash-command substitution.
- **Not covered:** large repositories, non-English projects, a nested `CLAUDE.md`, the hand-off to `write-agent-docs`, and the skill's
  `allowed-tools` restrictions.
