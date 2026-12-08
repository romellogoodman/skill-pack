# Hillclimb log: prompts/extractor.md

Objective: performance (item-level F1, programmatic grader). Surface: the prompt only.
Smallest gain worth acting on: +3 points.
Eval: 80 cases, split 56 train / 24 test (eval/split.json, fixed 2026-11-24). 3 repeats per case.
Noise: across the three baseline repeats the split means moved by at most 1.5 points (train) and 1.4 points (test). Treat a change of less than 1.5 points as no change.
Model under test: claude-haiku-4-5. Cost is mean USD per case-run.

| Round | Hypothesis | Patch | Train (95% CI) | Test (95% CI) | Cost | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | snapshots/extractor.baseline.md | 68.4 (65.9 to 70.9) | 67.2 (63.1 to 71.3) | $0.0038 | n/a |
| 1 | Due dates are wrong on notes with relative dates because the prompt never says what to resolve them against; a rule anchoring them to the meeting date should fix the date-bearing cases. | patches/round1.diff | 72.9 (70.5 to 75.3) | 71.0 (67.0 to 75.0) | $0.0039 | kept |
| 2 | Owner is wrong when ownership is implied by a reply ("I'll take that"); listing the ownership phrases seen in the failing notes should fix owner attribution. | patches/round2.diff | pending | pending | pending | pending |
