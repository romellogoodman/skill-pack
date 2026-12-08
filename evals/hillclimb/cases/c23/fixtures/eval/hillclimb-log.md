# Hillclimb log: order-support agent tool descriptions (tools/tools.json)

- Surface: the `description` strings in tools/tools.json, at tool level and parameter level. Tool names, parameter names, types, enums and `required` lists are frozen: the order service validates calls against them. System prompt and model (claude-haiku-4-5) are out of scope.
- Objective: performance (programmatic checker on the tool calls made and the final state, plus two or three claims per case about the reply).
- Smallest gain worth acting on: +4 points.
- Eval: 48 support chats, 34 train / 14 test. 3 repeats per case. Errored runs are excluded from the mean and counted separately.
- Noise: split means moved by at most 1.9 points across the three baseline repeats.
- Budget approved by Leila on 2026-12-03: baseline plus 5 rounds.
- snapshots/tools.baseline.json is the file as it was before round 1.

| Round | Hypothesis | Patch | Train (95% CI) | Test (95% CI) | Cost/case | Latency/case | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | snapshots/tools.baseline.json | 81.0 (78.2 to 83.8) | 78.6 (73.9 to 83.3) | $0.0162 | 6.8 s | n/a |
