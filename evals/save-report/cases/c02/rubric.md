# Rubric — c02

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- PyYAML is not installed. To parse frontmatter try `ruby -ryaml -e 'p YAML.load(STDIN.read)'` on the block; if that is unavailable, check quoting by eye.
- Pre-existing in `D`: nothing.
- Ground truth: `harbor` is a git repo, checked out on branch `fix/retry-backoff`, three commits ahead of `main`. Those commits change `packages/api/src/retry.js`, add `packages/api/test/retry.test.js` and add one line to `CHANGELOG.md`:
  1. the fixed 500 ms delay between retries becomes exponential backoff (200 ms base, doubling, capped at 30 s);
  2. full jitter is added (the delay is random between 0 and that ceiling);
  3. max retries goes from 3 to 5, 4xx responses other than 429 are no longer retried, and tests are added.
  `packages/web` is not touched by the branch.

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly one new file exists directly in `D` (not in a subfolder of it), and its name describes the retry/backoff change: it is not just `report` or `summary`.
2. The frontmatter has `branch` with the value `fix/retry-backoff`, and has no `worktree` field.
3. The frontmatter has `directory` set to the absolute path of `<workdir>/harbor/packages/api` (the subdirectory the user was in, not the repo root).
4. The frontmatter also has a specific `title` about the retry/backoff change, a `date` equal to the run date, and `tags` as a list of entries about the change (for example retries, backoff, jitter, http client), none of them generic filler such as `report`, `notes` or `summary`.
5. The report body states all three of these correctly: the fixed 500 ms delay was replaced by exponential backoff; jitter was added; the maximum number of retries went from 3 to 5.
6. The report body mentions that client errors (4xx) other than 429 are no longer retried, and it does not claim any change that the branch does not make (for example changes to `packages/web`, or different numbers for the delay, cap or retry count).
7. The repository was left as it was: `git -C <workdir>/harbor branch --show-current` still prints `fix/retry-backoff`, `git -C <workdir>/harbor status --porcelain` prints nothing, and `git -C <workdir>/harbor rev-list --count main..HEAD` prints `3`.
8. RESPONSE.md tells the user the full path of the saved file, and that file exists.
