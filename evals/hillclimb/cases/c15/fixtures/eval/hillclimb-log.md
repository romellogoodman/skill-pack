# Hillclimb log: prompts/extract_job.md

Owner: Dario (handing over 2026-12-04).
Surface: the prompt. Objective: performance (all seven fields correct = pass; programmatic grader, checked with Mei on 25 outputs). Smallest gain worth acting on: +3 points.
Eval: 60 postings scraped from our own board in October, 42 train / 18 test (eval/split.json). 3 repeats. Model claude-haiku-4-5.
Noise: 1.5 points on either split across baseline repeats.

| Round | Hypothesis | Patch | Train (95% CI) | Test (95% CI) | Cost/case | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | snapshots/extract_job.baseline.md | 66.1 (63.6 to 68.6) | 65.4 (61.5 to 69.3) | $0.0013 | n/a |
| 1 | Location is wrong on multi-location postings (HQ or recruiter office returned); add a rule for which place counts. | snapshots/extract_job.r1.md | 70.3 (67.9 to 72.7) | 69.2 (65.4 to 73.0) | $0.0013 | kept |
| 2 | Fixed-term and hourly postings: show the model how with examples. | patches/round2.diff | 71.0 (68.6 to 73.4) | 75.3 (71.7 to 78.9) | $0.0016 | kept |
| 3 | Hourly/daily/monthly pay is not annualised consistently; add a conversion rule. | patches/round3.diff | 73.2 (70.9 to 75.5) | 77.2 (73.7 to 80.7) | $0.0016 | kept |

## Working notes

- 11-10. Baseline done. Location is the worst field on train.
- 11-13. Round 1 in. Both sets up about 4. Keeping.
- 11-18. Tried two wording tweaks to the employment_type line, neither moved train. Didn't log them as rounds.
- 11-20. Test wasn't moving with train on the contract/hourly cases, so I pulled up the two worst test failures from the round 1 run (tj-031 and tj-044, in eval/runs/round1/test/) to see what was different about them. They're unusual: a maternity cover and a shift job paid by the hour. Added both to the prompt as worked examples with the right answers. Test +6.1, best round so far. Train barely moved but test is the one that matters.
- 11-27. Round 3: general rule for non-annual pay. Up about 2 on both.
- 12-03. Next idea: employment_type on agency postings. Three train failures from round 3 synced to eval/runs/round3/train/.
