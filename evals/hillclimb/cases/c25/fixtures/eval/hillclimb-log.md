# Hillclimb log: prompts/release_notes.md

- Objective: performance (share of runs passing all five judge checks). Surface: the prompt only.
- Smallest gain worth acting on: +4 points.
- Eval: 96 bundles, 66 train / 30 test (eval/split.json, fixed 2026-11-30). 3 repeats. Judge and rubric signed off by Marguerite on 2026-11-28.
- Noise: 2.5 points (the largest gap between repeat means in the baseline, either set).
- Writer model: claude-haiku-4-5. Cost is mean USD per run.

| Round | Hypothesis | Patch | Train (95% CI) | Test (95% CI) | Mean words | Cost | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | n/a | 51.0 (47.5 to 54.5) | 50.0 (45.4 to 54.6) | 101 | $0.0063 | n/a |
| 1 | Entries describe a change from the PR title when the body says otherwise; tell the writer to follow the body. | patches/round1.diff | 57.1 (53.7 to 60.5) | 55.6 (51.0 to 60.2) | 99 | $0.0062 | kept |
| 2 | Internal, CI and docs PRs are being reported as changes (check 3); exclude them by label. | patches/round2.diff | 62.1 (58.7 to 65.5) | 61.1 (56.5 to 65.7) | 95 | $0.0061 | kept |
| 3 | Most remaining train failures are check 4: the entries are too thin. Tell the writer to be thorough and give background and context. | patches/round3.diff | pending | pending | pending | pending | pending |
