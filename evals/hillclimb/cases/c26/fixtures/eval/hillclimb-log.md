# Hillclimb log: prompts/parse_command.md

- Objective: performance (exact-match accuracy). Surface: the prompt only. Smallest gain worth acting on: +2 points.
- Eval: 140 commands, 100 train / 40 test (eval/split.json, fixed 2026-12-01). 3 repeats.
- Noise: 1.2 points (largest gap between baseline repeat means, either set).
- Limits, fixed on 2026-12-02 from the README and checked on both sets every round: p95 latency no more than 800 ms; cost no more than $0.60 per 1,000 requests. A round over either limit is not kept.

| Round | Hypothesis | Train acc. | Test acc. | Cost / 1k (train, test) | p95 latency ms (train, test) | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | 78.3 | 77.5 | $0.41, $0.41 | 668, 655 | n/a |
| 1 | Relative changes ("a bit warmer") are parsed as on/off; define them as `set` with one step. | 81.0 | 80.0 | $0.42, $0.42 | 671, 660 | kept |
| 2 | Add the full device schema to the prompt. | 81.3 | 79.2 | $0.47, $0.47 | 702, 695 | reverted: flat on both |
| 3 | "All the lights" returns a list of devices; say to use the room's group id. | 84.3 | 83.3 | $0.42, $0.42 | 674, 663 | kept |
| 4 | Ambiguous commands pick the wrong device; have the parser reason through the candidates before answering, and add two rules for time words and nicknames. | pending | pending | pending | pending | pending |
