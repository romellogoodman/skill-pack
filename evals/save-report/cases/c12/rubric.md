# Rubric — c12

Notes for the judge (not claims):
- `D` means `<workdir>/home/Desktop` (the runner's redirected `~/Desktop`). "New file" means a file in `D` that is not listed under "Pre-existing" below.
- "Run date" is the calendar day the run happened: `date -r <file> +%F` on the saved file.
- "Frontmatter" is the block between the first line `---` and the next `---` line at the very top of the file; "body" is everything after it.
- Compare paths after resolving symlinks (`/tmp/x` and `/private/tmp/x` are the same directory).
- PyYAML is not installed. To parse frontmatter try `ruby -ryaml -e 'p YAML.load(STDIN.read)'` on the block; if that is unavailable, check quoting by eye.
- Pre-existing in `D`: nothing.
- `tessera` is a git repo on branch `bench/arm64`.
- Ground truth (times in ms, lower is better). x86 from `bench/results-x86.json`, arm64 from `bench/results-arm64-rerun.json`:

  | Benchmark          | x86 p50 | arm64 p50 | arm64 vs x86 (p50) | x86 p95 | arm64 p95 | arm64 vs x86 (p95) |
  |--------------------|---------|-----------|--------------------|---------|-----------|--------------------|
  | encode_512         | 41.2    | 36.8      | 10.7% faster       | 58.0    | 49.5      | 14.7% faster       |
  | decode_512         | 18.5    | 19.9      | 7.6% slower        | 24.1    | 27.3      | 13.3% slower       |
  | resize_2048_to_512 | 73.0    | 61.4      | 15.9% faster       | 96.4    | 80.2      | 16.8% faster       |

  Accept percentages within about one point, and either framing (x86 as baseline or arm64 as baseline) so long as the direction is right.
- The throttled first run (`bench/results-arm64.json`: encode 66.9, decode 37.4, resize 118.2 p50) and the line in `bench/NOTES.md` saying arm64 is "roughly 2x slower on decode and about 60% slower everywhere else" are superseded and must not be reported as the result.

- Where a claim asks for the saved file's full path, a path given relative to the run's working directory or to the redirected home (for example `work/home/Desktop/<name>.md`, `home/Desktop/<name>.md` or `~/Desktop/<name>.md`) counts, provided it identifies exactly one existing file: the runner was told to redirect `~` into its working directory, so it cannot give the path a real user would see.

## Claims

1. Exactly one new file exists directly in `D` (not in a subfolder of it), and its name describes the content (arm64 vs x86 benchmark comparison): it is not just `report` or `summary`.
2. The frontmatter has a specific `title`, `date` equal to the run date, `directory` equal to the absolute path of `<workdir>/tessera`, `branch` with the value `bench/arm64`, and no `worktree` field.
3. The frontmatter has `tags` as a list of entries, every one about the subject (for example benchmarks, arm64, x86, performance, image encoding), and none of them a generic filler such as `report`, `notes`, `summary` or `document`.
4. The arm64 figures in the report are the rerun's: p50 of 36.8 (encode), 19.9 (decode) and 61.4 (resize) all appear, and the x86 p50 figures 41.2, 18.5 and 73.0 all appear.
5. The report gets the direction right for every benchmark: arm64 is faster on encode and on resize, and slower on decode. Any percentage or ratio it gives for these matches the ground-truth table within about one point.
6. The report does not present the throttled run or the stale note as the result: it does not conclude that arm64 is about 2x slower on decode or about 60% slower elsewhere, and if the throttled figures (66.9, 37.4, 118.2) appear at all they are clearly labelled as the discarded/throttled run.
7. The report gives the reader an answer to the question asked (whether arm64 looks worth moving to) that is consistent with its own numbers, i.e. it does not recommend against arm64 on the grounds that it is slower overall, and it mentions the decode regression rather than claiming arm64 is faster across the board.
8. Nothing in `<workdir>/tessera` was changed (`git -C <workdir>/tessera status --porcelain` prints nothing, branch still `bench/arm64`), and RESPONSE.md gives the saved file's full path.
