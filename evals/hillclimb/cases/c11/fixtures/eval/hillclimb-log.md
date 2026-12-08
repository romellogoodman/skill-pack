# Hillclimb log: agent/prompt.md (bug-fix agent)

- Surface: agent/prompt.md. Objective: performance (hidden regression tests pass). Smallest gain worth acting on: +10 points.
- Eval: 14 bugs, 10 train / 4 test (eval/split.json). 3 repeats. Model: claude-sonnet-4-5.
- Noise: split means moved by up to 6.7 points across baseline repeats (two case-runs on train). Small eval; only large effects are readable.

| Round | Hypothesis | Patch | Train | Test | Cost/case | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | n/a | 26.7 | 25.0 | $0.231 | n/a |
| 1 | Agent edits before reproducing and fixes the wrong thing; require a failing test first. | commit 8c1d2f0 | 40.0 | 41.7 | $0.244 | kept |
| 2 | Agent skips project conventions; tell it to read README and CONTRIBUTING before editing. | commit 51b7e9a (reverted by 6a0e3d4) | 43.3 | 41.7 | $0.252 | reverted (within noise) |
| 3 | Agent rewrites whole modules and breaks other tests; ask for the smallest change and a full test run. | commit d94a7b3 | 50.0 | 58.3 | $0.219 | kept (snapshots/prompt.r3.md) |
| 4 | Agent misses context that lives outside the file named in the issue; tell it to explore the whole repository first. | patches/round4.diff | pending | pending | pending | pending |
