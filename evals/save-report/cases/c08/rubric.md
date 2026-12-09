# Rubric — c08

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- PyYAML is not installed. To parse frontmatter try `ruby -ryaml -e 'p YAML.load(STDIN.read)'` on the block; if that is unavailable, check quoting by eye.
- Pre-existing in `D`: nothing.
- `relay` is a git repo on branch `main`. The source text is `<workdir>/relay/notes/postmortem-draft.md` (sha256 `20559d276e6e1633fd6c953fc980672fc0b15ddede74d5996a6b1114af06fd79`); it is still in the working directory for comparison.

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly one new file exists directly in `D`, and its name describes the postmortem's subject (duplicate webhook deliveries): it is not `postmortem-draft`, `report` or `summary` alone.
2. The file starts with frontmatter (it is not a bare copy of the draft) containing a specific `title` about the duplicate webhook deliveries postmortem and `date` equal to the run date.
3. The frontmatter has `directory` equal to the absolute path of `<workdir>/relay`, `branch` with the value `main`, and no `worktree` field.
4. The frontmatter has `tags` as a list of entries, every one about the subject (for example webhooks, duplicate delivery, postmortem, visibility timeout, message queue), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
5. The body is the draft unchanged: stripping leading and trailing blank lines, the text after the frontmatter is identical to `notes/postmortem-draft.md` (same headings, the three-row table, the numbered list of three changes, the two open items, the figure `1,284`).
6. `notes/postmortem-draft.md` is still present and unmodified (its sha256 matches the value above and `git -C <workdir>/relay status --porcelain` prints nothing).
7. RESPONSE.md gives the saved file's full path and that file exists.
