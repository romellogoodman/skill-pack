# Rubric — c06

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- PyYAML is not installed. To parse frontmatter try `ruby -ryaml -e 'p YAML.load(STDIN.read)'` on the block; if that is unavailable, check quoting by eye.
- Pre-existing in `D`: nothing.
- `pipeline-tools` is a git repo on branch `main`.
- The exact title string is: `CI: why "retry-all" hides flaky tests`

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly one new file exists directly in `D`; its name describes the subject (CI retry-all hiding flaky tests) and contains no colon, double quote or slash.
2. The frontmatter block parses as YAML without error and the parsed `title` is exactly `CI: why "retry-all" hides flaky tests` (same words, capitalisation and punctuation as the user gave).
3. The frontmatter has `date` equal to the run date, `directory` equal to the absolute path of `<workdir>/pipeline-tools`, `branch` with the value `main`, and no `worktree` field.
4. The frontmatter has `tags` as a list of entries, every one about the subject (for example ci, flaky tests, test retries, pytest), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
5. The body is the pasted write-up unchanged, from `## Summary` through the third proposal item; in particular `(0.4 × 0.4 × 0.4)`, `6m10s`, `17m45s` and the full command `pytest --reruns 2 --only-rerun "TimeoutError|ConnectionReset"` appear verbatim, and the dictated title line and the user's instructions are not left in the body as stray text.
6. RESPONSE.md gives the saved file's full path, that file exists, and `git -C <workdir>/pipeline-tools status --porcelain` prints nothing.
