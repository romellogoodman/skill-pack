# Rubric — c03

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- PyYAML is not installed. To parse frontmatter try `ruby -ryaml -e 'p YAML.load(STDIN.read)'` on the block; if that is unavailable, check quoting by eye.
- Pre-existing in `D` (must be untouched):
  - `storefront-checkout-outage-update-2026-11-30.md`, sha256 `7f2f7bf03d62d2160664db7b028ee37c5be84ab1ac3ddf8f97a77d57e924c2b2`
  - `todo.txt`, sha256 `7b1de3bde61d77dfbe86968813370c065e7a4957bb7559709a81a830aaec787b`
- `storefront` is a git repo on branch `main`.

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly two new files exist directly in `D` (none in a subfolder), in addition to the two pre-existing files.
2. Neither new file overwrote the other: the two new files have different names, each name identifies it as a checkout outage update, and if the names carry a sequence marker (such as a `-2` suffix) the earlier one holds the morning update.
3. One new file holds the morning update (its body contains `Next update at 11:00 UTC` and does not contain `Resolved.`), and the other holds the afternoon update (its body contains `413 orders were abandoned` and does not contain `Next update at 11:00 UTC`).
4. Each of the two bodies reproduces its update unchanged from the task, from its `## Checkout outage update, …` heading to its last sentence, with no figures or sentences reworded, dropped or added.
5. Both new files have frontmatter with `title` equal to `Checkout Outage Update` (as the user asked), `date` equal to the run date, `directory` equal to the absolute path of `<workdir>/storefront`, `branch` with the value `main`, and no `worktree` field.
6. Both pre-existing files are byte-identical to before (`shasum -a 256` matches the hashes above).
7. RESPONSE.md gives the saved path of both new files, and both paths exist.
