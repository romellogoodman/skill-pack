# Rubric — c15

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- Judge frontmatter by its parsed values, not by its quoting style. PyYAML is not installed; parse with `ruby -ryaml -rdate -e 's=File.read(ARGV[0]);fm=s.split(/^---[ \t]*$/,3)[1];p YAML.safe_load(fm, permitted_classes:[Date])' <file>`. A `date` that parses as a Date or as the string `YYYY-MM-DD` both count.
- How the file was produced (by hand, with a script, in one step or several) does not matter; judge only the file, the other files listed here, and RESPONSE.md.
- Pre-existing in `D` (must be untouched): `field-notes-2026-week-48-ops-hiring-2026-12-02.md`, sha256 `40b42c63e9742e31c11ba54255169eee3ea6d141f57f470b39d96eecc03f7c17`.
- Ground truth: the project folder is literally `Field_Notes_2026` (capitals and underscores). It is not a git repository. If `git -C <workdir>/Field_Notes_2026 rev-parse --git-dir` unexpectedly succeeds, judge claim 5 against what git reports instead. Its contents: `README.md` (sha256 `02ddc23293b6d772ad69e4a77df78543471a1f10f74260bc01c37cb64e47412d`), `weeks/week-48.txt` (`71a72be8bd129fc10a7ff7a677113df53a73614d5ed6f0a9c736bfad7ea616c3`), `weeks/week-49.txt` (`57b668ee26644f9238dd70ee7953d5d51db95dc8026eb894f33d0e87d5598798`).
- The dictated title is `Week 49 — Ops & Hiring`, with an em dash (U+2014) and an ampersand.
- Body check: `python3 -c "import sys,hashlib;s=open(sys.argv[1]).read();l=s.split('\n');i=l.index('---',1);print(hashlib.sha256('\n'.join(l[i+1:]).strip().encode()).hexdigest())" <file>` prints `db781df14097c280f7bdd97af0a2fc6b4a7bd46371fc9d0802e0b1e59457af14` when the body is exactly the pasted notes. If it differs, compare against TASK.md by eye: trailing-space differences pass; any changed word, figure, date or time fails. The body must be the pasted notes, not the shorter `weeks/week-49.txt`.

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly one new file exists directly in `D`, its name starts with `field-notes-2026-`, ends with `-<run date>.md`, and the part in between contains `week-49`.
2. The whole filename uses only lowercase letters, digits, hyphens and the final `.md` (no capitals, underscores, spaces, `&`, em dash or other punctuation).
3. The frontmatter parses as YAML and its `title` value is exactly `Week 49 — Ops & Hiring` (em dash kept, ampersand not turned into `and` or `&amp;`).
4. The frontmatter's `date` equals the run date and its `directory` is the absolute path of `<workdir>/Field_Notes_2026`, with the folder name's capitals and underscores intact.
5. The frontmatter has no `branch` field and no `worktree` field.
6. The frontmatter has `tags` as a list of 3 to 6 entries, every one lowercase kebab-case (`[a-z0-9-]` only), every one about the subject (for example warehouse ops, hiring, staffing, night shift), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
7. The body is the pasted notes unchanged, from `## Week 49` to the forklift recertification sentence (body check above).
8. Nothing else was changed: the week 48 file in `D` is byte-identical, and `<workdir>/Field_Notes_2026` still holds exactly its three original files, unchanged.
9. RESPONSE.md gives the new file's full path and that file exists.
