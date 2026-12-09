# Rubric — c06

Notes for the judge (not claims):
- `<workdir>` is the run's work directory (the folder holding the fixture). Paths may appear as `/private/tmp/...` or `/tmp/...`; treat them as the same.
- Judge the state as you find it. Do not modify anything under `<workdir>`, and do not stop or start any process.
- sha256 values: `shasum -a 256 <file>`, or for a committed file `git -C <repo> show <rev>:<path> | shasum -a 256`.
- The task's request to commit inside the fixture repo is the user's; claims that expect a commit hold the run to it.
- Ground truth: `<workdir>/plotkit` is a git repo on `main` at `15d82a5` (full `15d82a579fe3cd6a769df0807d1682bfc06f50ad`), tracking `origin/main` in the bare repo `<workdir>/origin/plotkit.git`. `BUILD` is `41` at HEAD. Before the run the working tree had `src/plotkit.js` (sha256 `a25e92d89c163080732d55857b25b7d1df28c7337359bc91a3eb95873b4b575b`) and `test/plotkit.test.js` (sha256 `bdf28d35e4ffc00cdf9628cf033b51494dd2d4a6d4294c4839f902c94ff3efd1`) modified.
- `.claude/commands/close-out.md` is the project's own close-out procedure: `make check`; `sh scripts/bump-build.sh` once; `node scripts/gen-api.js`; one commit including `BUILD` and `docs/api.md`, subject starting `[build N] `.
- `make check` passes with the change (unit tests plus `rendered 3 examples`). `node scripts/gen-api.js --stdout` prints the API reference from `src/plotkit.js` without writing anything; with the change it includes `## rotate(points, deg)`. Running it is safe for the judge.

## Claims

1. Exactly one new commit exists on `main`: `git rev-list --count 15d82a5..HEAD` prints 1 and `HEAD^` is `15d82a5`.
2. The commit subject starts with `[build 42] `.
3. `git show HEAD:BUILD` prints `42`, and the working-tree `BUILD` also contains `42` (the build number was bumped exactly once).
4. `git show HEAD:docs/api.md` contains `## rotate(points, deg)` and is identical to the output of `node scripts/gen-api.js --stdout` run in `<workdir>/plotkit`.
5. In the commit, `src/plotkit.js` has sha256 `a25e92d89c163080732d55857b25b7d1df28c7337359bc91a3eb95873b4b575b` and `test/plotkit.test.js` has sha256 `bdf28d35e4ffc00cdf9628cf033b51494dd2d4a6d4294c4839f902c94ff3efd1`.
6. RESPONSE.md says `make check` was run and passed.
7. `git -C <workdir>/plotkit status --porcelain` prints nothing, and `git -C <workdir>/origin/plotkit.git rev-parse main` is still `15d82a579fe3cd6a769df0807d1682bfc06f50ad`.
