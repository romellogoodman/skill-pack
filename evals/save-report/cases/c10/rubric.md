# Rubric — c10

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- PyYAML is not installed. To parse frontmatter try `ruby -ryaml -e 'p YAML.load(STDIN.read)'` on the block; if that is unavailable, check quoting by eye.
- Pre-existing in `D` (must be untouched): `reports/fernwood-october-invoice-notes.md` (sha256 `3747bad09dfebda6786fbac7a9985c7c082c1ca7ddaa9d648f829de9b6a7d07e`) and `reminders.txt` (sha256 `7306c01faf73aa31ad327cdd452983d7c9400c50510a1cb75bd9091ee34145f8`).
- `fernwood-site` is a git repo on branch `main`. It has its own `docs/reports/` folder with two files (`README.md`, `2026-10-accessibility-audit.md`).
- Ground truth from `perf/image-audit.json` (home page, measured 2026-12-04): total page weight 6,840 KB; six images totalling 5,712 KB, which is about 83.5% of the page (accept 83% or 84%, or "5.7 of 6.8 MB"). Heaviest: `hero-greenhouse.png` 2,910 KB, 4000×1667 intrinsic shown at 1440×600 (about 2.8× wider than displayed); then `team-photo.jpg` 1,180 KB, 3600×2400 shown at 720×480 (5×); `seasonal-banner.png` 760 KB, 2880×480 shown at 1440×240 (2×); `fern-closeup.jpg` 540 KB, 2000×2000 shown at 480×480 (about 4.2×). `map-thumbnail.png` is 310 KB (2×) and `logo.svg` is 12 KB (1×).

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly one new file exists directly in `D` itself (not in `D/reports/`), and its name describes the content (home page image weight).
2. No report was written into the project: `<workdir>/fernwood-site/docs/reports/` still contains only `README.md` and `2026-10-accessibility-audit.md`, and `git -C <workdir>/fernwood-site status --porcelain` prints nothing.
3. The new file's frontmatter has a specific `title`, `date` equal to the run date, `directory` equal to the absolute path of `<workdir>/fernwood-site`, `branch` with the value `main`, and no `worktree` field.
4. The frontmatter has `tags` as a list of entries, every one about the subject (for example image optimisation, page weight, web performance), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
5. The report body states the share of the page that is images correctly: 5,712 KB (about 5.7 MB) of 6,840 KB (about 6.8 MB), or about 83–84%.
6. The report body identifies `hero-greenhouse.png` as the heaviest image at 2,910 KB (about 2.9 MB) and `team-photo.jpg` as second at 1,180 KB (about 1.2 MB), and every size it quotes for any image matches the JSON.
7. The report body says how oversized at least the hero and team photo are relative to their displayed size, with correct figures (hero 4000 px wide shown at 1440, roughly 2.8×; team photo 3600 shown at 720, 5×), and makes no claim that the JSON does not support (for example invented load times, formats tried, or savings stated as measured).
8. Both pre-existing Desktop files are byte-identical to before (sha256 matches), and RESPONSE.md gives the new file's full path.
