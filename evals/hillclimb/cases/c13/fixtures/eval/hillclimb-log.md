# Hillclimb log: prompts/classify_clause.md

- Surface: the prompt only. Model (claude-haiku-4-5), max_tokens and the runner are out of scope.
- Objective: performance (exact-match label accuracy, programmatic grader).
- Smallest gain worth acting on: +3 points.
- Eval: 120 clauses from signed contracts, 84 train / 36 test (eval/split.json, fixed 2026-11-16). 3 repeats per case.
- Noise: across the three baseline repeats the split means moved by at most 1.4 points. Treat less than that as no change.
- Each run writes eval/runs/<round>/summary.json; transcripts stay on the eval box.

| Round | Hypothesis | Patch | Train (95% CI) | Test (95% CI) | Cost/case | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | (snapshot on eval box) | 74.6 (72.9 to 76.3) | 73.1 (70.4 to 75.8) | $0.0009 | n/a |
| 1 | Liability caps and indemnities are confused because the prompt never distinguishes them; one rule separating "limits recovery" from "covers third-party claims" should fix the liability/indemnity cases. | (commit 4e1a9c2) | 78.2 (76.6 to 79.8) | 76.9 (74.3 to 79.5) | $0.0009 | kept |
| 2 | Clauses are classified by their heading; telling the model to classify by what the clause does should fix the mis-headed clauses. | snapshots/classify_clause.r2.md | 81.1 (79.6 to 82.6) | 79.6 (77.1 to 82.1) | $0.0009 | kept |
| 3 | Clauses that mention two topics get the label of the topic mentioned first; a rule to pick the operative obligation should fix the termination-on-non-payment and termination-on-assignment cases. | patches/round3.diff | pending | pending | pending | pending |
