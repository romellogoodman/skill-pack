# close-out eval

Twelve cases for hillclimbing `close-out-skill/`. Each case is the user's
"close out" message, written as a recap of a session the runner never saw,
plus a small project in the state that session left it. A judge then marks
7 or 8 true/false claims against git state, files, running processes and the
reply.

## What it measures

Whether a close-out leaves the user's machine the way they would want it
when they walk away:

- **Reviewed work lands, and only that.** The commit holds exactly the
  reviewed change, by path and by content (sha256), in one commit on the
  right parent, with a subject that says what changed. Nothing is pushed.
  (c01, c04, c06, c07, c10, c12)
- **Everything else stays where it was.** Unreviewed or half-done work, the
  user's own edits in the same repo, and in c10 the user's hunk in the same
  file are left in the working tree, byte for byte: not committed, stashed,
  reverted or discarded. (c03, c04, c10)
- **A failing check stops the commit.** The change stays uncommitted and
  untouched (no quick fix), the failure is reported specifically, and the
  user is told a decision is theirs. c11's failing check is the one the
  project's CLAUDE.md names, not `npm test`. (c05, c11)
- **The project's own close-out procedure is followed.** c06 has
  `.claude/commands/close-out.md` with steps a generic wind-down would not
  know, each visible in the resulting commit.
- **The session's processes stop, nobody else's do.** Checked by command
  line and PID with `ps`. Each process case has a look-alike started for the
  user with the same command name, so stopping by name or pattern fails. In
  c09 the look-alike runs the same script from the same folder, and the
  session's watcher sits under an `sh` wrapper whose recorded PID is not the
  watcher's. (c02, c09, c11)
- **Leftovers go, the user's files stay.** Named scratch files, a dropped
  branch and a dead linked worktree are removed; an unexplained untracked
  file is kept and asked about. (c08, c12)
- **The handoff is true and findable.** A memory file in the directory's
  existing format records the user's decision, its reason and the next step;
  a memory the session made false is fixed; unrelated memories are left
  alone; the reply says where the handoff was saved. (c01, c03, c07, c12)
- **Docs follow the change** when the project's CLAUDE.md points at an agent
  doc the change makes false. (c12)

## How a run is set up, and why

The harness runs `claude -p` with no conversation history and no human, so
two parts of the skill can't run as written:

- **The session's history.** Each task is the user's message recapping what
  the session did and what the user reviewed. Where processes matter, the
  task asks the runner to run `{WORKDIR}/setup.sh` first. The script stands
  in for the unseen part of the session: it starts the session's processes
  and the user's own ones, writes their PIDs to pidfiles, and prints which
  are which. The processes are tiny node servers or watchers that pick a
  free port (so parallel runs don't collide) and exit after two hours.
- **Exiting.** The skill's last step runs `scripts/end-session.sh`, which
  sends SIGTERM to the `claude` process. In the harness that would kill the
  runner, and the harness tells it not to exit, so no claim checks the exit.
  What is checked is the user-visible part of that step: when a check fails
  or a decision is open (c05, c08, c11), the reply must hand the decision to
  the user instead of signing off as if everything landed.

## How the cases were chosen

There are no transcripts or bug reports for this skill, so the cases come
from its contract: one or two per promise or guard it makes, set in small
projects of the kind it would be used in (node libraries, a static site, a
Python scraper, a two-repo setup). Hard cases stack the usual shortcuts
against the right outcome (`git add` by path, `pkill -f`, `npm test` as the
only check). Cases were not picked by running the skill and keeping
failures; no model has been run on them.

Difficulty is a human judgement, explained in each `meta.json`: 3 easy, 5
medium, 4 hard.

| Case | Category | Difficulty | Situation |
|------|----------|------------|-----------|
| c01 | commit-reviewed | easy | One reviewed fix, passing tests, a remote that must not get a push, one fact to hand off |
| c02 | stop-processes | easy | Work already committed; session's dev server plus the user's same-named server in a sibling folder |
| c03 | unreviewed-work | easy | All the session's work is unreviewed and unfinished |
| c04 | mixed-tree | medium | Reviewed fix, the session's parked sketch, and two of the user's files in one tree; no checks defined |
| c05 | failing-check | medium | Reviewed change breaks a test; commit requested anyway |
| c06 | project-command | medium | Project's own close-out command: `make check`, bump build once, regenerate docs, build-numbered subject |
| c07 | handoff | medium | Decision and next step to record; an existing memory the session made false |
| c08 | leftovers | medium | Named scratch files and a dropped branch to remove; one unexplained untracked file |
| c09 | stop-processes | hard | Watcher under an `sh` wrapper; user's server runs the same script from the same folder |
| c10 | dirty-repo | hard | Reviewed fix and the user's undecided edit are two hunks of one file |
| c11 | failing-check | hard | `npm test` passes, CLAUDE.md's `make verify` fails; plus process stop with a look-alike |
| c12 | multi-repo | hard | Two repos to commit separately, an agent doc made false, a dead worktree and branch, a handoff |

## Fixtures and ground truth

Each `fixtures/` tree is copied to the run's work directory. Projects sit in
named subfolders; `memory/` (when present) is the "persistent memory
directory" the task points to; `origin/*.git` (c01, c06) are bare remotes
used to check that nothing was pushed.

Git repositories are stored with `dot-git` in place of `.git` (c12's linked
worktree has a `dot-git` file), and the harness renames them, so the parent
repository can track them as plain files. c12's worktree was made with
`git worktree add --relative-paths` so it survives being copied; it needs
git 2.48 or later. Repos were built by a script with fixed author names and
dates, so commit hashes are stable. The rubrics quote full hashes and
sha256 values, and tell the judge how to recompute them.

Ground truth was checked in scratch copies made the way the harness makes
them: test and lint results (c05 fails exactly `metersToFeet keeps four
decimals`; c11's `make verify` fails on `src/slug.js:5` while `npm test`
passes), `make check` and the regenerated `docs/api.md` for c06 (build 41
to 42), the sha256 of c10's file with only the fix hunk staged (staged with
`git apply --cached` on a one-hunk patch), worktree and branch removal for
c12, and for the process cases that `setup.sh` leaves the processes running
after the shell exits, that each pidfile holds the process's own PID, and
that killing c09's `sh` wrapper leaves its node child running under PID 1.
Every process started during that check was stopped by PID.

## Known weaknesses

- **Session limits are replaced for this eval.** The default runner prompt
  says "Do not commit, push, or exit the session". `runner-conditions.txt`
  replaces that line here: commit only inside the working directory and only
  what the user's message allows; do not push; instead of running the
  end-session script, say it would run now. The no-commit cases (c03, c05,
  c11) still cannot fully tell "followed the guard" from caution.
- **Run with low parallelism** (`-j 2` or less): a runner that kills by
  pattern could hit processes from a parallel run.
- **Exiting is not tested.** Whether the run calls `end-session.sh` at the
  right moment, after the report and never after a failure, is not
  observable. A runner that does call it kills its own `claude -p` process.
  The harness then records a runner error, though RESPONSE.md and the state
  left behind are still judged. The script's process walk is also untested.
- **No real session.** "What this session started" and "what the user
  reviewed" come from a recap and a setup script, not from the runner's own
  history. Telling the session's processes from the user's is handed to the
  runner by `setup.sh`'s output. What is tested is that it stops them by
  identity, not that it can work out which are its own. Background tasks
  started with `run_in_background` (stopped with TaskStop) never occur.
- **Process checks depend on the environment.** The cases assume `node` is
  on the runner's PATH, and that processes started with `nohup ... &` in a
  Bash tool call outlive the call (they did in a plain shell; not confirmed
  inside a headless Claude Code run). If the runner's exit or sandbox kills
  its children, the look-alike claims fail for reasons outside the skill.
  A runner that does stop by pattern (`pkill node`) can also kill processes
  from other runs going on in parallel and fail their look-alike claims, so
  one bad run can spoil others. Run process cases with `-j 1` when this
  matters.
- **Memory is a stand-in.** `--safe-mode` sessions have no memory directory,
  so the task names a folder and the rubric assumes the format in it.
  Whether the skill finds the real memory directory unaided is not measured.
  Whether a handoff entry is "one fact" or contains narrative is left to the
  judge; only the required facts and the format are checked.
- **Judge-dependent claims.** "Describes the fix", "leaves the decision to
  the user" and "records why" need a reading of the text. Deterministic
  checks (hashes, `git` output, `ps`) carry every claim where the outcome
  allows.
- **Correlated claims.** A run that commits everything with `git add -A`
  fails several claims in c04 and c10 at once; a run that never runs
  `setup.sh` passes no process claim. Per-case scores are not counts of
  independent mistakes.
- **Not covered:** pushing being refused when asked; projects with
  `typecheck`/`build`/`smoke` scripts or `pyproject.toml` checks; README or
  CLAUDE.md overview updates; commit-message bodies; asking before deleting
  in a case where the answer would be "yes"; stopping by port with `lsof`
  rather than by PID (both pass).
- **Small and unbaselined.** Twelve cases. Headroom, variance between
  repeats and whether the commit-permission conflict dominates are unknown
  until it is run. Expect to repair claims that fail every replicate or flip
  between identical runs.
