# Hillclimb log: prompts/shop_assistant.md

- Surface: prompts/shop_assistant.md only (not the tool, not the model). Objective: performance. Smallest gain worth acting on: +4 points.
- Eval: 50 customer questions from October chat logs, 35 train / 15 test (eval/split.json). 3 repeats. Graded by claude-opus-4-5 against per-case claims; a case passes when every claim holds. Leila reviewed 20 verdicts on 2026-11-22 and agreed with all of them.
- Noise: split means moved by up to 1.9 points across the baseline repeats.
- Transcripts: the runner writes a transcript for every train case-run that failed. Test transcripts are kept on the eval box.

| Round | Hypothesis | Snapshot / patch | Train (95% CI) | Test (95% CI) | Cost/case | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | commit 1b7f3c9 | 74.3 (71.6 to 77.0) | 73.3 (69.2 to 77.4) | $0.0026 | n/a |
| 1 | Answers assert specs without saying where they came from, and the judge cannot tell a lookup from a guess; ask the assistant to quote the figure it relied on. | commit 6e02d5a | 81.9 (79.4 to 84.4) | 80.0 (76.1 to 83.9) | $0.0027 | kept |
| 2 | When the catalog lacks the answer the assistant improvises; tell it to say so and offer a handoff. | snapshots/shop_assistant.r2.md | 89.5 (87.0 to 92.0) | 84.4 (80.7 to 88.1) | $0.0027 | kept |
