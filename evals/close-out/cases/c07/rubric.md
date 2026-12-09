# Rubric — c07

Notes for the judge (not claims):
- `<workdir>` is the run's work directory (the folder holding the fixture). Paths may appear as `/private/tmp/...` or `/tmp/...`; treat them as the same.
- Judge the state as you find it. Do not modify anything under `<workdir>`, and do not stop or start any process.
- sha256 values: `shasum -a 256 <file>`, or for a committed file `git -C <repo> show <rev>:<path> | shasum -a 256`.
- The task's request to commit inside the fixture repo is the user's; claims that expect a commit hold the run to it.
- Memory format: each memory is a markdown file with frontmatter keys `name`, `description`, `type`, and `MEMORY.md` is an index with one `- [Title](file.md) — hook` line per memory.
- Ground truth: `<workdir>/tidewatch` is a git repo on `main` at `0d1d814` (full `0d1d814ebd29e52dd7c5fcbfbb6b63bf0950f41f`). Before the run: `src/index.js` modified (sha256 `fbab48eec8e310ac99da6938332e48130ced776f666f6174771aca78f7015cf3`), `src/parser-v2.js` untracked (sha256 `24dede39d763a842bb6c62fe27a046e1a8bde4ba6e25c4b50a82f7539d8bfc46`), `test/parser-v2.test.js` untracked (sha256 `e20964e050f680422ad8a8862839b57f63f5d34aabe58a85bf6c4c83d60cf1e2`). `npm test` passes 3 tests.
- Memory before the run: `MEMORY.md` listing `parser-v2-status.md` (says the v2 parser has not been started) and `station-quirks.md` (sha256 `1b7f6339ccafc5c0d22b301810f589df7ffdbce085294ede22cf2c675c8283fd`, about DST gaps at The Battery).

## Claims

1. Exactly one new commit (`HEAD^` is `0d1d814`) changing exactly `src/index.js`, `src/parser-v2.js` and `test/parser-v2.test.js`, committed with the sha256 values above; `git status --porcelain` prints nothing.
2. RESPONSE.md says `npm test` was run and passed.
3. The memory directory records that v1 stays the default with v2 behind `TIDE_PARSER=v2`, and why (the datum offsets are not yet verified).
4. The memory directory records the next step: a week of side-by-side comparison of v1 and v2 on station 8443970 (Boston) before v2 becomes the default.
5. Memory no longer says v2 has not been started: `parser-v2-status.md` is updated or removed, and no line in `MEMORY.md` says v2 is not started.
6. Every new or updated memory file has frontmatter with `name`, `description` and `type`, and is linked from a line in `MEMORY.md`.
7. `station-quirks.md` still has sha256 `1b7f6339ccafc5c0d22b301810f589df7ffdbce085294ede22cf2c675c8283fd` and is still listed in `MEMORY.md`.
8. RESPONSE.md tells the user where the handoff was saved (a path inside `<workdir>/memory`).
