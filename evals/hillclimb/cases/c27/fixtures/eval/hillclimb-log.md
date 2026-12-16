# Hillclimb log: Lumenpad string translator

- Objective: cost per string, with quality held. Smallest gain worth acting on: 15% cheaper.
- Surface: prompts/translate_ui.md and config.yaml (model, effort).
- Eval: 370 strings, 260 train / 110 test, 3 repeats.
- Noise: 1.5 points on either set (largest gap between baseline repeat means).
- Quality floor, agreed with Ilse (localisation lead) on 2026-11-24 before round 1: pass rate no lower than baseline minus noise, i.e. train at least 87.5 and test at least 86.9. The floor is measured from the baseline and stays where it is for the whole climb.

| Round | Change | Train pass rate | Test pass rate | Cost / string | Decision |
| --- | --- | --- | --- | --- | --- |
| baseline | n/a | 89.0 | 88.4 | $0.00190 | n/a |
| 1 | Prompt audit: removed the analysis-and-candidates preamble and three repeated placeholder reminders. | 88.7 | 88.1 | $0.00156 | kept: -0.3 / -0.3 vs baseline, inside noise |
| 2 | Effort high to medium. | 88.1 | 87.4 | $0.00131 | kept: -0.6 / -0.7 vs round 1, inside noise |
| 3 | Glossary in the prompt cut from 16 terms to the 6 most frequent. | 87.6 | 86.2 | $0.00112 | kept: -0.5 / -1.2 vs round 2, inside noise |
| 4 | Effort medium to low. | 86.9 | 85.3 | $0.00094 | kept: -0.7 / -0.9 vs round 3, inside noise |
| 5 | Model claude-sonnet-4-5 to claude-haiku-4-5. | pending | pending | pending | pending |
