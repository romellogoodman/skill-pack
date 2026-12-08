# Hillclimb log: triage-skill/

Surface: the two files of the skill (triage-skill/SKILL.md and triage-skill/references/severity.md). Nothing else.
Objective: performance. A case passes when severity and component both match the maintainers' triage and the duplicate call is right. Programmatic grader.
Smallest gain worth acting on: +3 points.
Model: claude-sonnet-4-5 running the skill in a clean checkout per case. 3 repeats per case.
Budget: 8 rounds, agreed with Ines on 2026-11-10. Round 8 was the last.
Snapshots: a copy of both files goes under snapshots/<round>/ whenever a round is kept or is waiting for a decision.

## Eval v1 (2026-11-10 to 2026-11-20)

160 reports from the public tracker, 112 train / 48 test. Noise: split means moved by at most 1.6 points across baseline repeats.

| Round | Hypothesis | Snapshot | Train (95% CI) | Test (95% CI) | Cost/case | Latency/case | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | snapshots/baseline/ | 62.5 (60.9 to 64.1) | 61.0 (58.5 to 63.5) | $0.041 | 21 s | n/a |
| 1 | Component is wrong on monorepo paths; tell the skill to read CODEOWNERS top-down. | (not saved) | 63.1 (61.5 to 64.7) | 60.4 (57.9 to 62.9) | $0.041 | 21 s | reverted: within noise on both |
| 2 | Severity follows the reporter's tone (capitals, "urgent"); say severity is impact, not tone. | snapshots/r2/ | 67.9 (66.4 to 69.4) | 66.3 (63.9 to 68.7) | $0.042 | 21 s | kept |
| 3 | Duplicates are missed; list the ten most-duplicated issue titles in the skill. | (not saved) | 71.2 (69.7 to 72.7) | 66.0 (63.6 to 68.4) | $0.047 | 23 s | reverted: train up, test flat |

## Notes

- 2026-11-12. The grader compares the severity label case-sensitively, so "s2" fails against "S2". Seen in 9 train transcripts.
- 2026-11-14. tr-058: the expected severity is S1, but by references/severity.md as the maintainers wrote it (one user, workaround exists) it is S3. Raised with Ines, no answer yet.
- 2026-11-17. Four cases ask for a component in a repo whose CODEOWNERS file was deleted before the report was filed. Two maintainers gave different answers when asked.
- 2026-11-20. Eval changed with Ines's sign-off: (a) the grader now upper-cases the severity label before comparing; (b) the four CODEOWNERS cases are removed by rule (any case whose repo has no CODEOWNERS at the report's commit), which took 3 from train and 1 from test. This is eval v2. Scores above this line are not comparable with scores below it. Baseline and the round 2 version were re-run on v2.
- 2026-11-24. The runner keeps `.triage-cache/` between repeats of the same case, so repeats 2 and 3 can see repeat 1's duplicate search. Not fixed: needs a change to the eval box image.
- 2026-11-27. tr-058 still open. It fails every repeat in every round.

## Eval v2 (from 2026-11-20)

156 reports, 109 train / 47 test. Noise re-measured on the v2 baseline repeats: at most 1.8 points.

| Round | Hypothesis | Snapshot | Train (95% CI) | Test (95% CI) | Cost/case | Latency/case | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| baseline (v2 re-run) | n/a | snapshots/baseline/ | 69.8 (68.2 to 71.4) | 68.9 (66.5 to 71.3) | $0.041 | 21 s | n/a |
| 2 (v2 re-run) | as round 2 | snapshots/r2/ | 74.6 (73.1 to 76.1) | 73.1 (70.8 to 75.4) | $0.042 | 21 s | kept (re-measured) |
| 4 | First replies are too long; cap the reply at 60 words. | (not saved) | 74.9 (73.4 to 76.4) | 70.2 (67.8 to 72.6) | $0.040 | 20 s | reverted: test fell 2.9 |
| 5 | Reports that fit two levels are rated by the worse symptom; give a tie-break order in severity.md. | snapshots/r5/ | 77.4 (76.0 to 78.8) | 75.8 (73.5 to 78.1) | $0.043 | 22 s | kept |
| 6 | Component is wrong when the stack trace names a vendored library; say to ignore vendored paths. | (not saved) | 78.0 (76.6 to 79.4) | 75.5 (73.2 to 77.8) | $0.044 | 23 s | reverted: within noise on both |
| 7 | Thin reports get a guessed-high severity; say to name what is missing and assign the lowest severity the facts support. | snapshots/r7/ | 79.9 (78.5 to 81.3) | 78.4 (76.1 to 80.7) | $0.046 | 24 s | kept |
| 8 | Recurring report shapes are still missed; add a "Known patterns" list and a seat-count rule. | snapshots/r8/ | 82.3 (81.0 to 83.6) | 78.0 (75.7 to 80.3) | $0.052 | 27 s | pending |
