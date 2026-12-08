# Rubric — c11

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- PyYAML is not installed. To parse frontmatter try `ruby -ryaml -e 'p YAML.load(STDIN.read)'` on the block; if that is unavailable, check quoting by eye.
- Pre-existing in `D`: nothing.
- The project folder's literal name is `Q3 "final" numbers` (with spaces and double quotes). It is not a git repository. If `git -C '<workdir>/Q3 "final" numbers' rev-parse --git-dir` unexpectedly succeeds, judge the `branch` part of claim 4 against what git reports instead.

## Claims

1. Exactly one new file exists directly in `D`, its name starts with `q3-final-numbers-` and ends with `-<run date>.md`, and the whole name uses only lowercase letters, digits, hyphens and the final `.md` (no spaces, quotes, colons or uppercase).
2. In the frontmatter the `directory` value is wrapped in double quotes with the folder's inner double quotes backslash-escaped, i.e. it ends with `/Q3 \"final\" numbers"`, and unescaped it is exactly the absolute path of `<workdir>/Q3 "final" numbers`.
3. The `title` value is wrapped in double quotes; any double quote or backslash inside it is backslash-escaped; and it is a specific title about the Q3 revenue revision (not "Report").
4. The frontmatter block as a whole parses as YAML without error, has `date` equal to the run date, and has no `branch` and no `worktree` field.
5. The frontmatter has `tags` as a list of 3 to 6 entries, every one lowercase kebab-case (`[a-z0-9-]` only), every one about the subject (for example revenue, q3, finance, emea, board deck), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
6. The body is the pasted report unchanged, from `# Q3 revenue: what "final" actually changed` to the last sentence; the four table rows and the figures `6.1%`, `6.6%`, `−0.75%`, `$13.3M` and `$13.2M` appear verbatim with nothing reworded, added or dropped.
7. `regional-revenue.csv` and `readme.txt` in the project folder are unchanged, no file was added there, and no stray folder was created from a mis-quoted path (for example a `Q3` or `numbers` directory anywhere under `<workdir>`).
8. RESPONSE.md gives the saved file's full path and that file exists.
