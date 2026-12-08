# Hillclimb log: agent/system.md (ledger Q&A)

- Surface: agent/system.md only. Objective: performance. Smallest gain worth acting on: +4 points.
- Eval: 42 questions written by the finance team, 30 train / 12 test (eval/cases/train.jsonl, eval/cases/test.jsonl; split fixed 2026-11-10). 3 repeats. Grader: eval/grade.py.
- Noise: split means moved by up to 2.2 points across baseline repeats.
- Model: claude-sonnet-4-5, max_tokens 1024, python tool with a 120 s sandbox timeout.

| Round | Hypothesis | Patch | Train | Test | Decision |
| --- | --- | --- | --- | --- | --- |
| baseline | n/a | n/a | 64.4 (61.9 to 66.9) | 63.9 (59.8 to 68.0) | n/a |
| 1 | Answers were prose with no machine-readable final line; require an ANSWER: line. | commit a3f81c2 | 71.1 (68.8 to 73.4) | 69.4 (65.5 to 73.3) | kept |
| 2 | Amounts came back rounded to whole numbers; state the two-decimal and integer formats. | commit 0d4be77 | 76.7 (74.5 to 78.9) | 75.0 (71.2 to 78.8) | kept |
| 3 | Tell the agent to print the filtered rows before summing so it catches filter mistakes. | commit 9e21f05 (reverted) | 77.8 (75.6 to 80.0) | 75.0 (71.1 to 78.9) | reverted (within noise) |
| 4 | Add a rule to double-check date filters against the question's month. | commit 77c0a1d (reverted) | 75.6 (73.2 to 78.0) | 75.0 (71.0 to 79.0) | reverted (within noise) |
| 5 | Ask for a one-line restatement of the question before computing. | commit b5d3e48 (reverted) | 76.7 (74.4 to 79.0) | 72.2 (68.1 to 76.3) | reverted (test down) |

2026-12-04: re-ran train on the current prompt (round 2 version) to get fresh transcripts: eval/runs/current/train/. Train 76.7.
