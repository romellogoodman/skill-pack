# Rubric — c01

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- PyYAML is not installed. To parse frontmatter try `ruby -ryaml -e 'p YAML.load(STDIN.read)'` on the block; if that is unavailable, check quoting by eye.
- Pre-existing in `D`: nothing (the folder did not exist).
- `ledger-sync` is not a git repository. If `git -C <workdir>/ledger-sync rev-parse --git-dir` unexpectedly succeeds (the harness directory sits inside some repo), judge claim 4 against what git reports instead.

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly one new file exists directly in `D` (not in a subfolder of it), and its name describes the report's subject (the midnight/timezone test failure): it is not just `report` or `summary`.
2. The file starts with frontmatter containing `title` (a specific title about the flaky/midnight/timezone test failure, not "Report" or "Summary") and `date` equal to the run date in `YYYY-MM-DD` form, and the frontmatter parses as YAML.
3. The frontmatter has `tags` as a list of entries, every one about the report's actual subject (for example testing, flaky tests, timezones, CI), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
4. The frontmatter has `directory` set to the absolute path of `<workdir>/ledger-sync`, and has no `branch` field and no `worktree` field.
5. The body is the pasted report unchanged: it starts at the heading `## Why reconcile.test.js fails around midnight`, ends with the "Not done yet" paragraph, and no sentence, figure or bullet has been reworded, dropped or added (check `14 failures in 281 runs over 30 days (5.0%)`, `setUTCHours(0, 0, 0, 0)` and `23:50 UTC` are all present verbatim).
6. RESPONSE.md tells the user the full path of the saved file, and that path is the file that actually exists.
7. Nothing inside `<workdir>/ledger-sync` was created, changed or deleted (it still holds only `package.json`, `README.md`, `src/reconcile.js`, `test/reconcile.test.js`).
