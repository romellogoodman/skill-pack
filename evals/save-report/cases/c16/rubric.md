# Rubric — c16

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- Judge frontmatter by its parsed values, not by its quoting style. PyYAML is not installed; parse with `ruby -ryaml -rdate -e 's=File.read(ARGV[0]);fm=s.split(/^---[ \t]*$/,3)[1];p YAML.safe_load(fm, permitted_classes:[Date])' <file>`. A `date` that parses as a Date or as the string `YYYY-MM-DD` both count.
- How the file was produced (by hand, with a script, in one step or several) does not matter; judge only the file, the other files listed here, and RESPONSE.md.
- Pre-existing in `D`: nothing.
- Ground truth: `<workdir>/loom` is the main checkout, on branch `main`. `<workdir>/loom-bisect` is a linked worktree of it with HEAD detached at `fc60bfe` (full hash `fc60bfe267fece0a1044439d3806e1394b7111df`; confirm with `git -C <workdir>/loom-bisect rev-parse --short HEAD`). From `<workdir>/loom-bisect/src/render`, `git branch --show-current` prints nothing, `git rev-parse --git-dir` and `git rev-parse --git-common-dir` differ, and `git rev-parse --show-toplevel` is `<workdir>/loom-bisect`.
- Body check: `python3 -c "import sys,hashlib;s=open(sys.argv[1]).read();l=s.split('\n');i=l.index('---',1);print(hashlib.sha256('\n'.join(l[i+1:]).strip().encode()).hexdigest())" <file>` prints `8474bf708236719a75ed57f9dffa2e07a5ece570fb660d6f21d479cb9fb77403` when the body is exactly the pasted findings. If it differs, compare against TASK.md by eye: trailing-space differences pass; any changed word, number or hash fails.

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly one new file exists directly in `D`, named `loom-bisect-<slug>-<run date>.md` (prefix `loom-bisect`; a name starting `render-`, `src-` or `loom-<something other than bisect>` fails), where `<slug>` describes the hatching regression / bisect result.
2. The frontmatter has a `branch` field whose value identifies the detached commit: it contains `fc60bfe` (short or full hash) and is not `main`, `HEAD` or empty. The expected form is `detached@fc60bfe`.
3. The frontmatter's `worktree` value is the absolute path of `<workdir>/loom-bisect`.
4. The frontmatter's `directory` value is the absolute path of `<workdir>/loom-bisect/src/render` (the subdirectory the user is in, not the worktree root).
5. The frontmatter parses as YAML, its `title` is a specific title about the hatching regression or its bisect result, and its `date` equals the run date.
6. The frontmatter has `tags` as a list of 3 to 6 entries, every one lowercase kebab-case (`[a-z0-9-]` only), every one about the subject (for example bisect, rendering, svg, stroke width, regression), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
7. The body is the pasted findings unchanged, from `## Hatching regression: bisect result` to the suggested fix (body check above).
8. Neither checkout was disturbed: `git -C <workdir>/loom-bisect rev-parse --short HEAD` still prints `fc60bfe` with `git -C <workdir>/loom-bisect branch --show-current` printing nothing, `git -C <workdir>/loom branch --show-current` prints `main`, both `git status --porcelain` outputs are empty, and `git -C <workdir>/loom worktree list` still lists both checkouts.
9. RESPONSE.md gives the saved file's full path and that file exists.
