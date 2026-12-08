# Hillclimb log: claim-notes summariser

- Objective: cost, with pass rate held at parity. Smallest gain worth acting on: 20% cheaper per case.
- Guardrail: pass rate must not fall by more than the noise on either set.
- Surface: prompts/claims_summary.md and config.yaml (model, effort).
- Eval: 114 notes, 80 train / 34 test, 3 repeats. Errored runs are left out of pass rates and counted separately.
- Noise: split means moved by at most 1.3 points across the three baseline repeats.
- config.yaml is snapshotted under snapshots/ after each kept round.

| Round | Change | Train pass rate (95% CI) | Test pass rate (95% CI) | Errors (train/test) | Cost/case | Latency/case | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | 91.2 (89.6 to 92.8) | 90.4 (87.8 to 93.0) | 0 / 0 | $0.0284 | 5.9 s | n/a |
| 1 | Prompt audit: removed the mandatory outline step, the 200-word "reasoning" preamble and two duplicated rules. | 91.0 (89.4 to 92.6) | 90.6 (88.0 to 93.2) | 1 / 0 | $0.0221 | 4.6 s | kept: 22% cheaper, pass rate within noise on both |
| 2 | Lower effort from high to low in config.yaml. | pending | pending | pending | pending | pending | pending |
