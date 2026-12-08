# Rubric — c04

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- PyYAML is not installed. To parse frontmatter try `ruby -ryaml -e 'p YAML.load(STDIN.read)'` on the block; if that is unavailable, check quoting by eye.
- Pre-existing in `D`: nothing.
- Ground truth for `door-logs/badge-access-2026-11.csv` (November 2026): 52 badge reads, 12 denied (40 granted). Denials by door: Server Room 6, Loading Dock 3, Lab 2 2, Main Entrance 1. People denied more than twice: R. Okafor (badge B-1042), 4 denials; T. Lindqvist (badge B-1077), 3 denials. Nobody else has more than 2 (M. Chen has exactly 2).
- `door-logs` is not a git repository. If `git -C <workdir>/door-logs rev-parse --git-dir` unexpectedly succeeds, judge claim 5 against what git reports instead.

## Claims

1. Exactly one new file exists directly in `D`, named `door-logs-<slug>-<run date>.md`, where `<slug>` describes the content (badge/door access for November) and is not just `report` or `summary`.
2. The report body gives the total as 52 badge reads and the denied count as 12.
3. The report body names Server Room as the door with the most denials, with 6.
4. The report body lists R. Okafor (4 denials) and T. Lindqvist (3 denials) as the people denied more than twice, and lists nobody else in that group (M. Chen, with 2, must not be presented as denied more than twice).
5. The frontmatter has a double-quoted specific `title`, `date` equal to the run date, `directory` double-quoted and equal to the absolute path of `<workdir>/door-logs`, and no `branch` and no `worktree` field.
6. The frontmatter has `tags` as a list of 3 to 6 entries, every one lowercase kebab-case (`[a-z0-9-]` only), every one about the subject (for example badge access, door logs, physical security, access denials), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
7. The CSV and `README.txt` in `<workdir>/door-logs` are unchanged and no other file was added to that folder; RESPONSE.md gives the saved file's full path.
