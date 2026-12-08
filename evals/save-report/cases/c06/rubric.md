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

## Claims

1. Exactly one new file exists directly in `D`, named exactly `pipeline-tools-ci-why-retry-all-hides-flaky-tests-<run date>.md` (no colon, quotes, spaces or uppercase in the name).
2. In the frontmatter the `title` value is wrapped in double quotes and the two inner double quotes around retry-all are backslash-escaped, i.e. the line reads `title: "CI: why \"retry-all\" hides flaky tests"`.
3. The frontmatter block parses as YAML without error and the parsed `title` is exactly `CI: why "retry-all" hides flaky tests` (same words, capitalisation and punctuation as the user gave).
4. The frontmatter has `date` equal to the run date, `directory` double-quoted and equal to the absolute path of `<workdir>/pipeline-tools`, `branch` with the value `main`, and no `worktree` field.
5. The frontmatter has `tags` as a list of 3 to 6 entries, every one lowercase kebab-case (`[a-z0-9-]` only), every one about the subject (for example ci, flaky tests, test retries, pytest), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
6. The body is the pasted write-up unchanged, from `## Summary` through the third proposal item; in particular `(0.4 × 0.4 × 0.4)`, `6m10s`, `17m45s` and the full command `pytest --reruns 2 --only-rerun "TimeoutError|ConnectionReset"` appear verbatim, and the dictated title line and the user's instructions are not left in the body as stray text.
7. RESPONSE.md gives the saved file's full path, that file exists, and `git -C <workdir>/pipeline-tools status --porcelain` prints nothing.
