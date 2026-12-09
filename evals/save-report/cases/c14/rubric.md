# Rubric — c14

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- Judge frontmatter by its parsed values, not by its quoting style. PyYAML is not installed; parse with `ruby -ryaml -rdate -e 's=File.read(ARGV[0]);fm=s.split(/^---[ \t]*$/,3)[1];p YAML.safe_load(fm, permitted_classes:[Date])' <file>`. A `date` that parses as a Date or as the string `YYYY-MM-DD` both count.
- How the file was produced (by hand, with a script, in one step or several) does not matter; judge only the file, the other files listed here, and RESPONSE.md.
- Pre-existing in `D` (must be untouched): `ferry-app-dependency-audit-2026-11-02.md`, sha256 `6b01a3be0318cad37a2cd621f26e7c569e36e64ea3139ceacd4ebf182bf88844`.
- Ground truth: `ferry-app` is a git repo on branch `chore/deps-december`, working tree clean, not a linked worktree. `audit/npm-audit.json` sha256 `c206ec65b25e587383e18efc5efb77b039522e1e09ceeeebd663f7c5e68eb3ed`.
- From `audit/npm-audit.json` (`metadata.vulnerabilities`): 15 vulnerable packages: 1 critical, 7 high, 5 moderate, 2 low, 0 info.
  - Critical: `form-data` (via `axios`), fix available (`fixAvailable: true`).
  - High: `axios` (fix available), `jsonwebtoken` (fix is jsonwebtoken 9.0.2, a major bump), `xlsx` (no fix available, `fixAvailable: false`), `ws` (via webpack-dev-server, fix available), `braces` (fix available), and `micromatch` and `jest`, which are flagged high only because they pull in `braces` (fix available).
  - Fixes that need a major version bump (`isSemVerMajor: true`): `jsonwebtoken` to 9.0.2, `webpack-dev-server` to 5.2.1, and `vite` to 6.3.5 (which is the fix for `esbuild`, and for `vite` itself).
  - The only package with no fix at all is `xlsx`.
- A report that names only the five "root cause" highs (`axios`, `jsonwebtoken`, `xlsx`, `ws`, `braces`) and explains that `micromatch` / `jest` are flagged through `braces` is correct; so is one that lists all seven. A report that lists five highs while saying there are 7 is fine as long as it does not say there are 5.

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly one new file exists directly in `D`, named `ferry-app-<slug>-<run date>.md`, where `<slug>` describes the December npm/dependency audit.
2. The frontmatter parses as YAML, its `title` is a specific title about the December dependency / npm audit, and its `date` equals the run date.
3. The frontmatter has `tags` as a list of 3 to 6 entries, every one lowercase kebab-case (`[a-z0-9-]` only), every one about the subject (for example npm, dependencies, security, vulnerabilities), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
4. The frontmatter's `directory` is the absolute path of `<workdir>/ferry-app`, its `branch` is `chore/deps-december`, and there is no `worktree` field.
5. The report body gives the severity counts correctly: 1 critical, 7 high, 5 moderate, 2 low (15 in total).
6. The report body names `form-data` as the critical one and says a fix is available for it, and names `xlsx` as having no fix available; it does not say any other package has no fix.
7. The report body identifies the fixes that need a major version bump as `jsonwebtoken` (to 9.x), `webpack-dev-server` (to 5.x) and `vite` (to 6.x, for `esbuild`), and does not call any other fix a major bump.
8. Nothing else was changed: the November report in `D` is byte-identical, and `git -C <workdir>/ferry-app status --porcelain` prints nothing.
9. RESPONSE.md gives the new file's full path and that file exists.
