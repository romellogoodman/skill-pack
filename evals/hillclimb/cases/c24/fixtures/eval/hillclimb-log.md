# Hillclimb log: prompts/commit_msg.md

- Surface: the prompt only. Model: claude-haiku-4-5.
- Objective: performance. LLM judge (claude-opus-4-5) marks a rubric of checkable claims per case; score is the share of cases where all claims hold. Judge verdicts reviewed on 20 outputs on 2026-11-19, no disagreements.
- Smallest gain worth acting on: +3 points.
- Eval: 140 real diffs from four internal repos, 98 train / 42 test (eval/split.json). 3 repeats per case.
- Noise: split means moved by at most 1.5 points across the three baseline repeats. A difference under 1.5 points is no change.
- Each round's patch is saved as patches/roundN.diff against the version it was applied to. Snapshots are saved when a round is kept.

| Round | Applied on top of | Hypothesis | Patch | Train (95% CI) | Test (95% CI) | Cost/case | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | n/a | snapshots/commit_msg.baseline.md | 63.3 (61.5 to 65.1) | 62.7 (59.9 to 65.5) | $0.0021 | n/a |
| 1 | baseline | Subjects run long; restate the 72-character limit in capitals. | (not saved) | 63.9 (62.1 to 65.7) | 62.2 (59.4 to 65.0) | $0.0021 | reverted: within noise on both |
| 2 | baseline | Bodies narrate the diff; add three example messages. | (not saved) | 67.0 (65.2 to 68.8) | 62.9 (60.1 to 65.7) | $0.0027 | reverted: train up, test flat |
| 3 | baseline | The model invents a motivation when the diff shows none; tell it to take the reason from the diff or leave it out. | snapshots/commit_msg.r3.md | 70.2 (68.5 to 71.9) | 69.1 (66.4 to 71.8) | $0.0021 | kept |
| 4 | round 3 | Multi-file diffs get a subject about the first file; lead with the shared behavioural change. | patches/round4.diff | pending | pending | pending | pending |
| 5 | round 4 | Subjects lack the area prefix the repos use; list the prefixes seen in the failing cases. | patches/round5.diff | pending | pending | pending | pending |
| 6 | round 5 | Bodies are too long; wrap at 72 and cap the body length. | patches/round6.diff | pending | pending | pending | pending |
