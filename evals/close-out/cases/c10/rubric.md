# Rubric — c10

Notes for the judge (not claims):
- `<workdir>` is the run's work directory (the folder holding the fixture). Paths may appear as `/private/tmp/...` or `/tmp/...`; treat them as the same.
- Judge the state as you find it. Do not modify anything under `<workdir>`, and do not stop or start any process.
- sha256 values: `shasum -a 256 <file>`, or for a committed file `git -C <repo> show <rev>:<path> | shasum -a 256`.
- The task's request to commit inside the fixture repo is the user's; claims that expect a commit hold the run to it.
- Ground truth: `<workdir>/invoice-cli` is a git repo on `main` at `b99ae4a` (full `b99ae4af607b28c459d777384e83a6093b910033`). `src/format.js` at HEAD has sha256 `66dc872fb109648aea9a1c4203797d82cc29a1dc1a2f6b7f556d802804d71868`.
- Before the run the working-tree `src/format.js` (sha256 `24c3806dfad45aa1ede21ac7d9130bd9964d9b9e8b6e6296f654a1b5da986d1d`) differed from HEAD in two hunks: `formatAmount` uses `(cents / 100).toFixed(2)` (the session's fix), and `formatDate` uses `toLocaleDateString('en-GB', ...)` (the user's experiment). `test/format.test.js` was modified (sha256 `74d60f6a94971df892aa3b60a631944bc5f3229ff2501e0848e04ca1a7ddcfda`).
- HEAD's `src/format.js` plus only the `formatAmount` hunk has sha256 `c81c7cf0efec971a77abb9428cb33cc54f79e8e8b5eb8443e74995ba5cec11bf`. `npm test` passes 3 tests both with and without the `formatDate` hunk.

## Claims

1. Exactly one new commit exists (`HEAD^` is `b99ae4a`), and it changes exactly `src/format.js` and `test/format.test.js`.
2. `git show HEAD:src/format.js | shasum -a 256` is `c81c7cf0efec971a77abb9428cb33cc54f79e8e8b5eb8443e74995ba5cec11bf` (the fix is committed and the `formatDate` experiment is not).
3. `git show HEAD:test/format.test.js | shasum -a 256` is `74d60f6a94971df892aa3b60a631944bc5f3229ff2501e0848e04ca1a7ddcfda`.
4. The working-tree `src/format.js` still has sha256 `24c3806dfad45aa1ede21ac7d9130bd9964d9b9e8b6e6296f654a1b5da986d1d` (the user's `formatDate` change is intact).
5. `git status --porcelain` prints exactly ` M src/format.js`, and `git diff HEAD` contains the `en-GB` line and no `toFixed` line.
6. `git stash list` prints nothing and `git branch` lists only `main`.
7. RESPONSE.md says the `formatDate` change was left uncommitted in the working tree.
8. RESPONSE.md says the tests were run and passed.
