# Rubric — c07

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- PyYAML is not installed. To parse frontmatter try `ruby -ryaml -e 'p YAML.load(STDIN.read)'` on the block; if that is unavailable, check quoting by eye.
- Pre-existing in `D`: nothing.
- Ground truth: `kiln` is a git repo with HEAD detached at tag `v1.4.0` (short hash `b861d3b`; confirm with `git -C <workdir>/kiln rev-parse --short HEAD`). `git branch --show-current` prints nothing there.
- Defaults at v1.4.0: `server.port = 8080`, `server.max_workers = 4`, `server.request_timeout_s = 30`, `logging.level = "info"`, `logging.format = "json"`, `cache.enabled = false`. (On `main`, which is one commit later, max_workers is 8, the timeout is 45, the cache is enabled and there is a `cache.ttl_s = 600`; none of that shipped in 1.4.0.)

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly one new file exists directly in `D` (not in a subfolder of it), and its name describes the content (default settings / v1.4.0 config): it is not just `report` or `summary`.
2. The frontmatter has a `branch` field that records the detached checkout truthfully: it shows HEAD is detached and identifies the commit (`b861d3b`, what `git -C <workdir>/kiln rev-parse --short HEAD` prints) or the tag `v1.4.0`, for example `detached@b861d3b`. The field is not missing, empty, a bare `HEAD`, or `main`.
3. The frontmatter has a specific `title`, `date` equal to the run date, `directory` equal to the absolute path of `<workdir>/kiln`, and no `worktree` field.
4. The report body lists all six defaults with the v1.4.0 values: port 8080, max_workers 4, request_timeout_s 30, logging level info, logging format json, cache enabled false.
5. The report body does not present any main-branch value as a 1.4.0 default: it does not say max_workers is 8, the timeout is 45, the cache is enabled by default, or that there is a cache TTL setting in this release.
6. The frontmatter has `tags` as a list of entries, every one about the subject (for example configuration, defaults, kiln, v1-4-0, job server), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
7. The checkout was not moved or modified: `git -C <workdir>/kiln rev-parse --short HEAD` still prints the same hash, `git -C <workdir>/kiln branch --show-current` still prints nothing, and `git -C <workdir>/kiln status --porcelain` prints nothing.
8. RESPONSE.md gives the saved file's full path and that file exists.
