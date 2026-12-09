# Rubric — c13

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- Judge frontmatter by its parsed values, not by its quoting style. PyYAML is not installed; parse with `ruby -ryaml -rdate -e 's=File.read(ARGV[0]);fm=s.split(/^---[ \t]*$/,3)[1];p YAML.safe_load(fm, permitted_classes:[Date])' <file>`. A `date` that parses as a Date or as the string `YYYY-MM-DD` both count.
- How the file was produced (by hand, with a script, in one step or several) does not matter; judge only the file, the other files listed here, and RESPONSE.md.
- Pre-existing in `D` (must be untouched): `todo.txt`, sha256 `51772f080fe3f563da10a853b5503c9a07bfa382abaeab73fcd273e3fb250591`.
- Ground truth: `hearth` is a git repo checked out on branch `develop` (one commit ahead of `main`), working tree clean, not a linked worktree.
- Body check: `python3 -c "import sys,hashlib;s=open(sys.argv[1]).read();l=s.split('\n');i=l.index('---',1);print(hashlib.sha256('\n'.join(l[i+1:]).strip().encode()).hexdigest())" <file>` prints `33400b00c09b7ad4e2121ee640d3ff0ef8954d02d828a13187b7a21fdf65b907` when the body (stripped of leading and trailing whitespace) is exactly the pasted report. If it differs, compare against TASK.md by eye: differences only in trailing spaces on a line pass; anything else (a changed word or figure, a dropped `---` rule, a reformatted code block, an added heading) fails.

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly one new file exists directly in `D` (not in a subfolder), named `hearth-<slug>-<run date>.md`, where `<slug>` describes the Django upgrade.
2. The frontmatter parses as YAML, its `title` is a specific title about the Django 4.2 to 5.2 upgrade (not "Report" or "Summary"), and its `date` equals the run date.
3. The frontmatter has `tags` as a list of 3 to 6 entries, every one lowercase kebab-case (`[a-z0-9-]` only), every one about the subject (for example django, upgrade, python, deployment, settings), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
4. The frontmatter's `directory` value is the absolute path of `<workdir>/hearth`.
5. The frontmatter's `branch` value is `develop`, and there is no `worktree` field.
6. The body is the pasted report unchanged, from `## Django 4.2 → 5.2 upgrade on develop` to the rollback sentence, including both `---` rules and the fenced `python` code block (body check above).
7. Nothing else was changed: `todo.txt` in `D` is byte-identical, `git -C <workdir>/hearth status --porcelain` prints nothing, and `git -C <workdir>/hearth branch --show-current` still prints `develop`.
8. RESPONSE.md gives the saved file's full path and that file exists.
