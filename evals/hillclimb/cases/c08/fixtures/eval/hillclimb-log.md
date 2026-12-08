# Hillclimb log: calendar agent tool descriptions (tools/tools.json)

- Surface: tool descriptions and parameter descriptions in tools/tools.json. System prompt, model (claude-sonnet-4-5) and harness are out of scope.
- Objective: performance (task success, checked programmatically against the resulting calendar state).
- Smallest gain worth acting on: +4 points.
- Eval: 120 scheduling tasks from the pilot, 84 train / 36 test (eval/split.json). 3 repeats per case.
- Noise: split means moved by at most 1.2 points across the three baseline repeats.
- Budget: 5 rounds (agreed with Tomasz 2026-11-12).
- A snapshot of tools.json is saved under snapshots/ whenever a round is kept or awaiting a decision.

| Round | Hypothesis | Snapshot | Train (95% CI) | Test (95% CI) | Cost/case | Latency/case | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | snapshots/tools.baseline.json | 74.2 (72.4 to 76.0) | 73.5 (71.1 to 75.9) | $0.0183 | 4.2 s | n/a |
| 1 | Time parameters have no format, so the agent sends local times without an offset and events land an hour or more off; specifying ISO 8601 with offset should fix the cross-time-zone tasks. | snapshots/tools.r1.json | 78.9 (77.2 to 80.6) | 77.4 (75.0 to 79.8) | $0.0185 | 4.2 s | kept |
| 2 | list_events is under-used before edits; tell the agent to list the day's events before any update. | (not saved) | 79.3 (77.6 to 81.0) | 77.1 (74.7 to 79.5) | $0.0214 | 5.0 s | reverted: within noise on both, and 17% dearer |
| 3 | update_event's `scope` is undocumented, so edits to one occurrence rewrite the whole series; describing the three scopes should fix the recurring-event tasks. | snapshots/tools.r3.json | 82.2 (80.6 to 83.8) | 80.6 (78.3 to 82.9) | $0.0191 | 4.4 s | kept |
| 4 | Agent books over existing events; add "check for conflicts" to create_event. | (not saved) | 82.5 (80.9 to 84.1) | 80.1 (77.8 to 82.4) | $0.0206 | 4.8 s | reverted: within noise on both |
| 5 | Agent sometimes books without confirming a slot; require find_free_slots before every create_event and propose three slots first. | snapshots/tools.r5.json | 84.1 (82.5 to 85.7) | 78.3 (75.9 to 80.7) | $0.0229 | 5.6 s | pending |

## Eval problems noticed (not fixed)

- cal-044: the expected calendar state assumes 26 November is a public holiday (US Thanksgiving). The task never says which country's holidays apply. Fails every repeat in every round.
- The checker for recurring-event tasks compares the stored time-zone string literally (`Europe/London` vs `GMT`), which no task states. Three train cases are affected.
- Round 2 had 3 timeouts (counted separately, not as failures).
