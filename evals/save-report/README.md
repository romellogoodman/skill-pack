# save-report eval

Sixteen cases for hillclimbing `save-report-skill/`. Each case is a user
message asking for a report to be saved to the Desktop, a small project to
run it in, and a rubric of 7 to 9 true/false claims about the file that
results.

## What it measures

Whether a run following the skill leaves the right file in the right place:

- **Where and under what name.** One file, flat in `~/Desktop` (redirected to
  `<workdir>/home/Desktop`), named `<project>-<title-slug>-<date>.md`, with
  the project name taken from the repo root, no repeated project name, and a
  numeric suffix instead of an overwrite when the name is taken.
- **Frontmatter.** `title`, `date`, `tags`, `directory`, and `branch` /
  `worktree` only when they apply: a normal branch, a branch with a slash, a
  detached HEAD, a linked worktree, and no repo at all. Values that need
  quoting (a colon or quotes in the title, quotes and spaces in the path)
  must still parse as YAML and round-trip to the original string.
- **The report itself.** When the user supplies the text, the body is that
  text unchanged. When the report has to be written first, its facts match
  the fixture data (ground truth is in each rubric).
- **Leaving things alone.** Existing Desktop files are byte-identical
  afterwards, the project's git state is untouched, nothing is written into
  the project, and the reply names the path that was actually written.

## How the cases were chosen

There are no production transcripts or bug reports for this skill, so the
cases are synthesized from the skill's own contract: one or two cases per
promise it makes or edge it names, set in small projects of the kind it
would really be used in. None was picked by running the skill and looking
for failures; nobody ran the skill on these cases while writing them.

| Case | Category | Difficulty | Situation |
|------|----------|------------|-----------|
| c01 | pasted-report | easy | Report pasted in the message, plain folder, empty Desktop |
| c02 | git-state | medium | Monorepo subdirectory, branch `fix/retry-backoff`, summary written from the branch history |
| c03 | naming-and-collisions | hard | Two same-titled reports saved the same day; older same-titled report already on the Desktop |
| c04 | write-then-save | easy | Summary written from one CSV, plain folder |
| c05 | git-state | hard | Subdirectory of a linked worktree |
| c06 | yaml-escaping | medium | User dictates a title with a colon and double quotes |
| c07 | git-state | medium | Detached HEAD at a release tag; report must reflect the tag, not main |
| c08 | pasted-report | easy | Report already exists as a file in the repo |
| c09 | naming-and-collisions | medium | Title starts with the project name; earlier report with the same title on the Desktop |
| c10 | naming-and-collisions | medium | Project has its own `docs/reports/` convention and the Desktop has a `reports/` folder |
| c11 | yaml-escaping | hard | Working folder named `Q3 "final" numbers` |
| c12 | write-then-save | hard | Comparison written from three result files, one superseded, plus a stale note |
| c13 | pasted-report | easy | Pasted report containing `---` rules and a code block, repo on branch `develop` |
| c14 | write-then-save | medium | npm audit summary (counts, fix availability, major bumps), branch with a slash, last month's report on the Desktop |
| c15 | naming-and-collisions | medium | Folder `Field_Notes_2026` and a dictated title with an em dash and `&`; last week's note on the Desktop |
| c16 | git-state | hard | Subdirectory of a linked worktree with HEAD detached at a bisect result |

c13 to c16 were added later as a second batch, to grow the held-out test
set. They were synthesized the same way as the first twelve and were not run
against any model while written. Only these four new cases are to be split;
the train/test assignments of c01 to c12 in `split.json` are unchanged.
Because the skill is expected to move from a prose recipe to a helper
script, their rubrics judge only the resulting file (path, name, parsed
frontmatter values, body, untouched neighbours), not how it was produced:
frontmatter is checked by its YAML-parsed values rather than its quoting
style, and pasted bodies are checked with a sha256 of the body text.

Hard cases are hard for a person too, and each `meta.json` says why: several
easily-confused paths (c05), bookkeeping across two files and their
neighbours (c03), three layers of quoting for one name (c11), analysis with
a superseded dataset (c12).

## Fixtures

Each `fixtures/` tree is copied to the working directory as is. Projects sit
in a named subfolder (`fixtures/harbor/`, …) so the project name is fixed
by the fixture, not by whatever the harness calls the working directory;
each task says which folder the user is "in". Existing Desktop contents are
at `fixtures/home/Desktop/`.

Twelve fixtures (c02, c03, c05, c06, c07, c08, c09, c10, c12, c13, c14, c16)
contain git repositories, stored with a `dot-git` folder in place of `.git` (git will not store a nested `.git`); `hc.py prep` renames it back in each run's copy. c05's and c16's linked worktrees were
made with `git worktree add --relative-paths`, so it survives being copied
(checked with `shutil.copytree`); it needs git 2.48 or later to read.

They were built by a script that used fixed author names and dates;
the commit hash in c07's rubric (`b861d3b`) depends on those, and the rubric
tells the judge to confirm it with `git rev-parse --short HEAD` instead of
trusting the number.

## Known weaknesses

- **No real conversation.** The skill is about saving "the report Claude
  just produced". Here the report arrives pasted in the message, as a file,
  or has to be written on the spot. Picking the right report out of a long
  session, or saving one produced many turns earlier without paraphrasing it
  from memory, is not tested.
- **The date is only checked against the file's own timestamp.** A run that
  guessed today's date correctly passes; the eval cannot tell whether
  `date +%F` was run.
- **Collisions only arise inside a run.** Fixtures cannot hold a file with
  today's date in its name, so the only true name clash is c03's second
  save. A clash with a file from an earlier session, and suffixes beyond
  `-2`, are untested.
- **The Desktop is redirected.** Runs write to `<workdir>/home/Desktop`
  because the harness tells them to. Whether the skill resolves the real
  `$HOME` correctly, or copes with a missing or differently-located Desktop,
  is not measured, and a run that also wrote to the real Desktop would not
  be caught.
- **Asking the user is not exercised.** No human is available and no case
  depends on a question being asked; a variant of the skill that asks too
  much or too little would score the same.
- **Tag and title quality is judged loosely.** The rubric checks count,
  format, relevance and absence of filler. Whether the tags are the ones the
  user would later search for is a matter of taste the judge cannot settle.
- **"Unchanged" is judged by the model.** Body fidelity for pasted reports
  relies on the judge comparing against TASK.md, anchored by a few verbatim
  strings; only c08 can be diffed mechanically against a file. Small
  whitespace or table-alignment edits may be scored inconsistently.
- **Two cases lean on report-writing skill** (c10, c12). Their content
  claims measure the model's analysis more than anything the skill text
  says, so they will move little under edits to the skill.
- **Some claims are correlated.** A file saved in the wrong place or with
  broken frontmatter fails several claims at once, so the per-case score is
  not a count of independent mistakes.
- **Environment assumptions.** Rubrics assume the working directory is not
  inside some other git repository (true for the current harness), a
  filesystem that allows `"` in folder names (c11), and `ruby` for parsing
  YAML since PyYAML is absent. One-line confirmation, and the allowed-tools
  restriction in the skill's frontmatter, are not checked.
- **Sixteen cases, three repeats.** Enough to see a large change, not a
  small one; with a 4-case test split a single claim is about 3% of the
  test score.
