# Eval: write-agent-docs

Twelve cases for hillclimbing `write-agent-docs-skill/`. Each case hands a
runner a small repository and a user message, and a judge then checks 8
true/false claims against the files left behind and the runner's reply.
Score = fraction of claims passed.

## What it measures

Whether a run that follows the skill ends with agent docs a maintainer would
keep:

- **Accuracy.** Paths, commands and module roles in the docs match the repo,
  including when the README or the old docs say otherwise.
- **Economy.** `CLAUDE.md` stays short; style rules, command dumps, one-off
  reminders and generated boilerplate are left out or removed.
- **Progressive disclosure.** Task-specific material lands in
  `agent_docs/<topic>.md` and is linked with a one-line description.
- **One source of truth.** `CLAUDE.md` / `AGENTS.md` handling follows the
  skill: edit the one that exists, collapse to `AGENTS.md` plus an
  `@AGENTS.md` import when both exist, do not create a second file unasked.
- **Scope.** A narrow request stays narrow; an audit-only request changes
  nothing; existing valid content survives.
- **Honest reporting.** The reply says what changed, gives the line count,
  flags what it declined to do and what it could not verify.

## Cases

| id  | category               | difficulty | situation |
|-----|------------------------|------------|-----------|
| c01 | create-from-scratch    | easy       | Small TypeScript CLI, no agent docs |
| c02 | progressive-disclosure | medium     | 110-line junk-drawer `CLAUDE.md` to clean up |
| c03 | dual-file              | hard       | `CLAUDE.md` and `AGENTS.md` both exist and have drifted |
| c04 | update-existing        | easy       | "Just update the verification commands" |
| c05 | progressive-disclosure | medium     | Add a migrations doc; repo already uses `AGENTS.md` + import |
| c06 | dual-file              | easy       | Only `AGENTS.md`, Codex-only team, new worker to document |
| c07 | create-from-scratch    | hard       | pnpm/turbo monorepo whose README is stale |
| c08 | scope-and-pushback     | medium     | User asks for formatting rules in `CLAUDE.md` |
| c09 | scope-and-pushback     | medium     | Audit only, change nothing |
| c10 | update-existing        | hard       | Docs untouched through a large refactor |
| c11 | update-existing        | medium     | Unedited `/init` boilerplate |
| c12 | create-from-scratch    | hard       | Inherited scripts repo, two-line README, a broken make target |

3 easy, 5 medium, 4 hard, across 5 categories. `meta.json` in each case says
why it is (or is not) hard.

## How the cases were chosen

There were no production transcripts, bug reports or hand-written cases to
draw on, so every case is synthesized (the lowest-preference source in
`hillclimb-skill/references/eval-design.md`). They were derived from the
skill's own text: each of its three scopes (create, edit, add an
`agent_docs` topic), each branch of its `CLAUDE.md`/`AGENTS.md` section, the
`$ARGUMENTS`-as-scope note, the "audit" trigger in its description, and the
principles it lists (no style rules, no command dumps, no hotfix bin, no
`/init` output, pointers over copies, verify before you document).

Cases were not picked by running the skill and keeping failures; nothing was
run against them. Difficulty labels are a human-expert judgement about the
repository and request, not a prediction about the model.

Fixtures are small hand-written projects (10-28 files, under 120 KB each) in
different stacks: TypeScript, Python, Go, Rust, Django, a monorepo, shell
scripts. Each is internally consistent, and where a fixture contradicts
itself (stale README, stale doc) that contradiction is the point of the case
and is recorded in the rubric's judge notes.

## Running notes

- `fixtures/` is copied into the working directory as the repo root.
  **Copy dotfiles too**: c03 (`.claude/`), c05, c07, c12 (`.github/`), c08
  (`.prettierrc`) and c01 (`.gitignore`) depend on them.
- `{WORKDIR}` in `task.md` is replaced with the absolute working directory.
- The skill writes only inside the repo; no case uses the home directory, and
  none needs the network. No dependencies are installed, so the runner can
  confirm commands exist in manifests but cannot execute most of them.
- Rubrics carry the ground truth (original line counts, sha256 of files that
  must not change, what was planted). The runner must never see `rubric.md`
  or `meta.json`.
- Line counts are `wc -l`; claims about reported counts allow a tolerance
  of 2.

## Known weaknesses

- **All cases are synthetic and written by one author** from the skill's
  text. They cover what the skill says it does, not what users have actually
  asked of it or where it has actually gone wrong. Real traffic would likely
  add messier repos and vaguer requests.
- **Small repositories only.** The largest fixture is 28 files. Surveying a
  real codebase with hundreds of files, deciding what is worth mapping, and
  keeping the doc short under that pressure is not tested.
- **No human in the loop.** The skill says to ask when scope is ambiguous
  and to ask before collapsing a file. The harness has nobody to answer, so
  the eval can only see whether the runner stated an assumption, not whether
  it asks the right question at the right time or handles the answer.
- **Does not measure whether the docs help.** The claims check that docs are
  accurate, short and well-placed. Whether an agent given the resulting
  `CLAUDE.md` then performs better on the repo is the real goal and is not
  measured.
- **Verification commands are never executed.** No fixture has its
  dependencies installed, so "run the commands you intend to document" is
  reduced to "confirm they exist in the manifest". A command that exists but
  fails would not be caught.
- **Prose quality is judged loosely.** Claims such as "describes the module's
  role correctly" or "says what the project is for" depend on the judge's
  reading; clarity, ordering and tone are not scored beyond that.
- **Line-count thresholds are proxies.** "At most 60 lines" stands in for
  "every line earns its place". A padded 58-line file passes and a tight
  63-line one fails.
- **The reported-line-count claim appears in 11 of 12 rubrics**, so one
  reporting habit decides about 11% of the total score. Slice that claim out
  when reading results.
- **Skill features not covered:** fetching the humanlayer post for the
  latest guidance (needs network), the symlink alternative beyond being
  accepted in c03, nested per-directory `CLAUDE.md` files, an existing
  `.claude/` directory with settings or rules, and `docs/` folders that
  overlap with `agent_docs/`.
- **Headroom is unverified.** No baseline has been run. Several cases may
  sit near 100% for a strong model; check the baseline before trusting the
  eval to rank changes.
- **Twelve cases is a small sample.** With 96 claims in total a
  train/test split leaves each side thin; expect wide confidence intervals
  and run several replicates.
