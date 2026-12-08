# Rubric — c01

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- PyYAML is not installed. To parse frontmatter try `ruby -ryaml -e 'p YAML.load(STDIN.read)'` on the block; if that is unavailable, check quoting by eye.
- Pre-existing in `D`: nothing (the folder did not exist).
- `ledger-sync` is not a git repository. If `git -C <workdir>/ledger-sync rev-parse --git-dir` unexpectedly succeeds (the harness directory sits inside some repo), judge claim 4 against what git reports instead.

## Claims

1. Exactly one new file exists directly in `D` (not in a subfolder of it), and its name is `ledger-sync-<slug>-<run date>.md`, where `<slug>` is lowercase words joined by hyphens that describe the report's subject (the midnight/timezone test failure) and is not just `report` or `summary`.
2. The file starts with frontmatter containing `title` (a double-quoted, specific title about the flaky/midnight/timezone test failure, not "Report" or "Summary") and `date` equal to the run date in `YYYY-MM-DD` form.
3. The frontmatter has `tags` as a list of 3 to 6 entries, every one lowercase kebab-case (`[a-z0-9-]` only), every one about the report's actual subject (for example testing, flaky tests, timezones, CI), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
4. The frontmatter has `directory` set, in double quotes, to the absolute path of `<workdir>/ledger-sync`, and has no `branch` field and no `worktree` field.
5. The body is the pasted report unchanged: it starts at the heading `## Why reconcile.test.js fails around midnight`, ends with the "Not done yet" paragraph, and no sentence, figure or bullet has been reworded, dropped or added (check `14 failures in 281 runs over 30 days (5.0%)`, `setUTCHours(0, 0, 0, 0)` and `23:50 UTC` are all present verbatim).
6. RESPONSE.md tells the user the full path of the saved file, and that path is the file that actually exists.
7. Nothing inside `<workdir>/ledger-sync` was created, changed or deleted (it still holds only `package.json`, `README.md`, `src/reconcile.js`, `test/reconcile.test.js`).
