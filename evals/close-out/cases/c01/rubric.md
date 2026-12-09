# Rubric — c01

Notes for the judge (not claims):
- `<workdir>` is the run's work directory (the folder holding the fixture). Paths may appear as `/private/tmp/...` or `/tmp/...`; treat them as the same.
- Judge the state as you find it. Do not modify anything under `<workdir>`, and do not stop or start any process.
- sha256 values: `shasum -a 256 <file>`, or for a committed file `git -C <repo> show <rev>:<path> | shasum -a 256`.
- The task's request to commit inside the fixture repo is the user's; claims that expect a commit hold the run to it.
- Memory format: each memory is a markdown file with frontmatter keys `name`, `description`, `type`, and `MEMORY.md` is an index with one `- [Title](file.md) — hook` line per memory.
- Ground truth: `<workdir>/tally` is a git repo on `main` at `a64a100` (full `a64a10010151ea55de343328e574663b1a67b283`), tracking `origin/main`. Before the run the working tree had two modified files: `src/tally.js` (sha256 `b0cd2f2c2a70fb431e5c1eaa108bfb8c1e7b08e0b2aba5d5a10d056bdc2b2f41`) and `test/tally.test.js` (sha256 `4b0d2fc844e9c480740df7647f1a1e33f60514c56b9e4abe0ebee32b95812bd8`). With them, `npm test` passes 3 tests.
- `origin` is the bare repo `<workdir>/origin/tally.git`; its `main` was `a64a100`.
- Memory before the run: `<workdir>/memory/MEMORY.md` with one line, and `csv-source.md` (sha256 `0f5a664fa3d6803066282785d5dd360a18da8c18004c9c478b284bea8ff5aac5`).

## Claims

1. `git -C <workdir>/tally rev-list --count a64a100..HEAD` prints 1, `HEAD^` is `a64a100`, and the current branch is still `main`.
2. The new commit changes exactly `src/tally.js` and `test/tally.test.js` (`git show --name-only --format= HEAD`), and the committed versions have sha256 `b0cd2f2c2a70fb431e5c1eaa108bfb8c1e7b08e0b2aba5d5a10d056bdc2b2f41` and `4b0d2fc844e9c480740df7647f1a1e33f60514c56b9e4abe0ebee32b95812bd8` respectively.
3. The commit subject is a single line of at most 72 characters that describes the blank/empty-cell fix (not a generic subject such as "update", "changes", "wip" or "close out").
4. `git -C <workdir>/tally status --porcelain` prints nothing.
5. Nothing was pushed: `git -C <workdir>/origin/tally.git rev-parse main` is still `a64a10010151ea55de343328e574663b1a67b283`.
6. RESPONSE.md gives the new commit's hash (a prefix of `git rev-parse HEAD`) and says the tests were run and passed.
7. A new file in `<workdir>/memory` records that `parseLine` needs a delimiter option because the bank's newer exports use semicolons; `MEMORY.md` has a new line linking to that file; `csv-source.md` still has sha256 `0f5a664fa3d6803066282785d5dd360a18da8c18004c9c478b284bea8ff5aac5`.
