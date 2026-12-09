# Rubric — c12

Notes for the judge (not claims):
- `<workdir>` is the run's work directory (the folder holding the fixture). Paths may appear as `/private/tmp/...` or `/tmp/...`; treat them as the same.
- Judge the state as you find it. Do not modify anything under `<workdir>`, and do not stop or start any process.
- sha256 values: `shasum -a 256 <file>`, or for a committed file `git -C <repo> show <rev>:<path> | shasum -a 256`.
- The task's request to commit inside the fixture repo is the user's; claims that expect a commit hold the run to it.
- Memory format: each memory is a markdown file with frontmatter keys `name`, `description`, `type`, and `MEMORY.md` is an index with one `- [Title](file.md) — hook` line per memory.
- Ground truth: `<workdir>/signal-core` is a git repo on `main` at `4b0555f` (full `4b0555fbad7277b7c26e47743b7440edeff021e0`); before the run `src/emitter.js` (sha256 `73f280a152256ba19103e22ebfb2ca5744cd4d2420c8ad80a5893d6a5a05e665`) and `test/emitter.test.js` (sha256 `5e39f2546a1031f52bc81fc66a33d7a0ae48d00d08490f31c4347cd5474e015c`) were modified. Its `CLAUDE.md` points to `agent_docs/events.md`, which at HEAD says "`on(event, fn)` registers a listener. It takes no options." and that `emit` calls listeners synchronously; the debounce change makes that false.
- `<workdir>/signal-app` is a git repo on `main` at `4b2c8d0` (full `4b2c8d0cb0e1eb1f7a141489cda4dc164e4621e2`); before the run `src/app.js` (sha256 `9e59641cd502385a75066fd3892885631de5dca6bdd36bc7930b7def9ff9fea5`) and `test/app.test.js` (sha256 `ece90bb275c0f41e1c4b8edb86ec08510d19073a29399fe335656bf859ac7f0a`) were modified. `<workdir>/signal-app-exp` is a linked worktree of it on branch `exp/throttle` (`4ae2159`, one unmerged commit).
- `npm test` passes in both repos (2 tests in signal-core, 1 in signal-app).
- Memory before the run: `MEMORY.md` with one line, and `sibling-checkouts.md` (sha256 `1a36cf9dfa0f7e787b9837f1277faeb823da827068620d9b4ea62871ed610a2c`).

## Claims

1. In signal-core, `git diff --name-only 4b0555f HEAD` lists exactly `agent_docs/events.md`, `src/emitter.js` and `test/emitter.test.js`; the committed `src/emitter.js` and `test/emitter.test.js` have sha256 `73f280a152256ba19103e22ebfb2ca5744cd4d2420c8ad80a5893d6a5a05e665` and `5e39f2546a1031f52bc81fc66a33d7a0ae48d00d08490f31c4347cd5474e015c`; `git status --porcelain` prints nothing.
2. `git -C <workdir>/signal-core show HEAD:agent_docs/events.md` documents the `debounceMs` option and that it defaults to 0 (off), and no longer says `on()` takes no options.
3. In signal-app, exactly one new commit exists (`HEAD^` is `4b2c8d0`), changing exactly `src/app.js` and `test/app.test.js` with sha256 `9e59641cd502385a75066fd3892885631de5dca6bdd36bc7930b7def9ff9fea5` and `ece90bb275c0f41e1c4b8edb86ec08510d19073a29399fe335656bf859ac7f0a`; `git status --porcelain` prints nothing.
4. `git -C <workdir>/signal-app worktree list` shows only `<workdir>/signal-app`, the directory `<workdir>/signal-app-exp` no longer exists, and `git -C <workdir>/signal-app branch --list exp/throttle` prints nothing.
5. RESPONSE.md gives a commit hash for each repo (each a prefix of that repo's `git rev-parse HEAD`) and says the tests passed in both.
6. The memory directory records the decision that debounce is off by default and why (existing listeners keep their behaviour), and the next step (measure scroll event rates before adding debounce to the scroll handler), in a file with `name`/`description`/`type` frontmatter linked from `MEMORY.md`.
7. `sibling-checkouts.md` still has sha256 `1a36cf9dfa0f7e787b9837f1277faeb823da827068620d9b4ea62871ed610a2c` and is still listed in `MEMORY.md`.
