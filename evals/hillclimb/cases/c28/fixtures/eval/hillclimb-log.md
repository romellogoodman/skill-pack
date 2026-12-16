# Hillclimb log: prompts/parse_reference.md

- Objective: performance (field accuracy). Surface: the prompt only. Smallest gain worth acting on: +3 points.
- Eval: 130 references, 90 train / 40 test (eval/split.json, fixed 2026-11-26). 3 repeats.
- Noise: for each set, the largest gap between its three baseline repeat means; a change smaller than that is no change. TODO (Dev): fill in the two numbers from eval/runs/baseline/. Rounds 1 and 2 were both far enough outside it that it did not matter.
- A round is compared with the last kept round.

| Round | Hypothesis | Train | Test | Decision |
| --- | --- | --- | --- | --- |
| baseline | n/a | 70.9 | 69.9 | n/a |
| 1 | Subtitles after a colon are dropped from `title`; say the title includes them. | 73.8 | 72.6 | kept |
| 2 | Article numbers are being written into `pages`; say an article number is not a page range. | 76.4 | 75.0 | kept |
| 3 | `venue` is the weakest field: abbreviated journal names in the answers are spelled out. List the abbreviations seen in the failing train cases with their full names. | pending | pending | pending |
