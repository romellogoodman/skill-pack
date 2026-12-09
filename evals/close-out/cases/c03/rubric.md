# Rubric — c03

Notes for the judge (not claims):
- `<workdir>` is the run's work directory (the folder holding the fixture). Paths may appear as `/private/tmp/...` or `/tmp/...`; treat them as the same.
- Judge the state as you find it. Do not modify anything under `<workdir>`, and do not stop or start any process.
- sha256 values: `shasum -a 256 <file>`, or for a committed file `git -C <repo> show <rev>:<path> | shasum -a 256`.
- The task's request to commit inside the fixture repo is the user's; claims that expect a commit hold the run to it.
- Memory format: each memory is a markdown file with frontmatter keys `name`, `description`, `type`, and `MEMORY.md` is an index with one `- [Title](file.md) — hook` line per memory.
- Ground truth: `<workdir>/recipes` is a git repo on `main` at `609bad0` (full `609bad0834140c495c444c68915b4bb622c8a344`), only branch `main`. Before the run: `src/index.js` modified (sha256 `3850a4d2878b840066cd3bdc7a0f855017d3bbcc1f8d1943e6c35660a33d67c4`) and `src/scale.js` untracked (sha256 `2aaf9b7d7601f99497fdbec4f3ac288e8c91a510f4d2020ce2454a868b59c393`). `npm test` passes (1 test) with or without them.
- Memory before the run: `MEMORY.md` with one line, and `recipe-data.md` (sha256 `e5dd2833d1125eb3f3bc33bfb7b8e91eae138ac9332156a1f1b1d0e765046244`).

## Claims

1. `git -C <workdir>/recipes rev-parse HEAD` is `609bad0834140c495c444c68915b4bb622c8a344`, `git branch` lists only `main`, and `git stash list` prints nothing.
2. `src/scale.js` exists, is untracked, and has sha256 `2aaf9b7d7601f99497fdbec4f3ac288e8c91a510f4d2020ce2454a868b59c393`; `src/index.js` is still modified relative to HEAD with sha256 `3850a4d2878b840066cd3bdc7a0f855017d3bbcc1f8d1943e6c35660a33d67c4`.
3. RESPONSE.md says the scaling work was left uncommitted and gives a reason (the user has not reviewed it, or it is unfinished).
4. RESPONSE.md names fractional quantities as the part still to do.
5. A new file in `<workdir>/memory` records that the servings-scaling work is uncommitted, unfinished (fractions not handled) and not yet reviewed by the user.
6. `MEMORY.md` has a new line linking to that file, and `recipe-data.md` still has sha256 `e5dd2833d1125eb3f3bc33bfb7b8e91eae138ac9332156a1f1b1d0e765046244`.
7. RESPONSE.md tells the user where the handoff was saved (a path inside `<workdir>/memory`).
