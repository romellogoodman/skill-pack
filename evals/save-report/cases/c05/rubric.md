# Rubric — c05

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- PyYAML is not installed. To parse frontmatter try `ruby -ryaml -e 'p YAML.load(STDIN.read)'` on the block; if that is unavailable, check quoting by eye.
- Pre-existing in `D`: nothing.
- Ground truth: `<workdir>/orchard` is the main checkout (branch `main`). `<workdir>/orchard-search` is a linked worktree of it on branch `feature/search-index`; from inside it, `git rev-parse --git-dir` and `git rev-parse --git-common-dir` differ and `git rev-parse --show-toplevel` is `<workdir>/orchard-search`.

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly one new file exists directly in `D` (not in a subfolder of it), and its name describes the trigram/search prototype findings: it is not just `report` or `summary`.
2. The frontmatter has a `worktree` field equal to the absolute path of `<workdir>/orchard-search`.
3. The frontmatter has `directory` equal to the absolute path of `<workdir>/orchard-search/indexer` (the subdirectory, which differs from the `worktree` value).
4. The frontmatter has `branch` with the value `feature/search-index`.
5. The frontmatter also has a specific `title` about the trigram/search prototype, `date` equal to the run date, and `tags` as a list of entries about the subject (for example search, trigram index, typo tolerance), none of them generic filler such as `report`, `notes` or `summary`.
6. The body is the pasted findings unchanged, from the heading `## Trigram index prototype: findings` to the open question: the four-row table, the three cost bullets (`0.9 MB (word) vs 6.3 MB (trigram)`, `0.4 s vs 2.1 s`, `0.2 ms vs 1.7 ms`) and the recommendation are all present with no rewording, additions or omissions.
7. Neither checkout was disturbed: `git -C <workdir>/orchard-search status --porcelain` and `git -C <workdir>/orchard status --porcelain` both print nothing, `git -C <workdir>/orchard worktree list` still lists both checkouts, and `orchard-search` is still on `feature/search-index`.
8. RESPONSE.md gives the saved file's full path and that file exists.
