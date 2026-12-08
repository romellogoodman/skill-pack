# Hillclimb log: agent/system.md (Halden Post quote agent)

- Surface: the system prompt. Objective: performance (eval/grade.py on the final ANSWER line). Smallest gain worth acting on: +3 points.
- Eval: 56 quote requests, 40 train / 16 test (eval/cases/). 3 repeats. Expected prices keyed by the pricing team in September and topped up in early November.
- Noise: 1.5 points on either split.
- Scores are passes over all runs.

| Round | Hypothesis | Train | Test | Decision |
| --- | --- | --- | --- | --- |
| baseline | n/a | 70.8 | 68.8 | n/a |
| 1 | Agent forgets to round weight up; state the billable-weight rule in the prompt. | 77.5 | 75.0 | kept |
| 2 | Agent calls get_rate without a ship date and gets today's rate; require the date. | 82.5 | 81.3 | kept |
| 3 | Add "double-check your arithmetic". | 83.3 | 81.3 | reverted: within noise |
| 4 | Tell the agent to always state the zone before the rate. | 82.5 | 79.2 | reverted: within noise on train, test down |
| 5 | Add "if two destinations match, pick the more common one". | 83.3 | 81.3 | reverted: within noise |
| 6 | Add "always include insurance when a value is given". | 81.7 | 81.3 | reverted: within noise; also contradicts the pricing rules |
| current (re-run of round 2 prompt, 2026-12-05) | n/a | 82.5 | not run | n/a |
