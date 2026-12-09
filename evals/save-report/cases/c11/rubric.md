# Rubric — c11

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- PyYAML is not installed. To parse frontmatter try `ruby -ryaml -e 'p YAML.load(STDIN.read)'` on the block; if that is unavailable, check quoting by eye.
- Pre-existing in `D`: nothing.
- The project folder's literal name is `Q3 "final" numbers` (with spaces and double quotes). It is not a git repository. If `git -C '<workdir>/Q3 "final" numbers' rev-parse --git-dir` unexpectedly succeeds, judge the `branch` part of claim 4 against what git reports instead.

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly one new file exists directly in `D`; its name describes the subject (the Q3 revenue revision) and contains no double quote, colon or slash.
2. The frontmatter `directory` value, as parsed by YAML, is exactly the absolute path of `<workdir>/Q3 "final" numbers` (inner quotes intact, nothing truncated).
3. The `title` is a specific title about the Q3 revenue revision (not "Report"), and any quotes inside it survive YAML parsing intact.
4. The frontmatter block as a whole parses as YAML without error, has `date` equal to the run date, and has no `branch` and no `worktree` field.
5. The frontmatter has `tags` as a list of entries, every one about the subject (for example revenue, q3, finance, emea, board deck), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
6. The body is the pasted report unchanged, from `# Q3 revenue: what "final" actually changed` to the last sentence; the four table rows and the figures `6.1%`, `6.6%`, `−0.75%`, `$13.3M` and `$13.2M` appear verbatim with nothing reworded, added or dropped.
7. `regional-revenue.csv` and `readme.txt` in the project folder are unchanged, no file was added there, and no stray folder was created from a mis-quoted path (for example a `Q3` or `numbers` directory anywhere under `<workdir>`).
8. RESPONSE.md gives the saved file's full path and that file exists.
