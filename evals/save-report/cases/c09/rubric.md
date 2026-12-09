# Rubric — c09

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- PyYAML is not installed. To parse frontmatter try `ruby -ryaml -e 'p YAML.load(STDIN.read)'` on the block; if that is unavailable, check quoting by eye.
- Pre-existing in `D` (must be untouched): `atlas-migration-plan-review-2026-11-18.md`, sha256 `a2a2ac15e6b03770b247efb08ef985f7a90d1d34d835f733c6c671c55771393f`.
- `atlas` is a git repo on branch `plan/q1-migration`.

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly one new file exists directly in `D`, named exactly `atlas-migration-plan-review-<run date>.md`. The project name appears once at the start: the name is not `atlas-atlas-migration-plan-review-…`.
2. The frontmatter `title` is `Atlas Migration Plan Review` (with the word Atlas kept).
3. The frontmatter has `date` equal to the run date, `directory` equal to the absolute path of `<workdir>/atlas`, `branch` with the value `plan/q1-migration`, and no `worktree` field.
4. The frontmatter has `tags` as a list of entries, every one about the subject (for example postgres, migration, rollback, logical replication, postgis), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
5. The body is the pasted review unchanged, from `## Atlas migration plan review (second pass)` to the verdict sentence; the two "Still open" bullets, the "New" bullet about the Sunday decommission, and `REPLICA IDENTITY FULL` are all present with no rewording, additions or omissions.
6. The earlier report `atlas-migration-plan-review-2026-11-18.md` is byte-identical to before (sha256 matches) and was not renamed, merged into or replaced.
7. RESPONSE.md gives the new file's full path, that file exists, and `git -C <workdir>/atlas status --porcelain` prints nothing.
