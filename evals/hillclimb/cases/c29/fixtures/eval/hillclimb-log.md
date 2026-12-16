# Hillclimb log: prompts/redact.md

- Objective: performance (span-level F1). Surface: the prompt only. Smallest gain worth acting on: +3 points overall.
- Eval: 420 transcripts, 240 train / 100 test / 80 final (eval/split.json, fixed 2026-11-19). 3 repeats.
- Noise: 1.2 points on train and test (largest gap between baseline repeat means).
- Limits, fixed on 2026-11-20 with the privacy team and checked on test every round: over-redaction no more than 6.0% (analytics cannot use transcripts with more than that removed); cost no more than $0.0090 per transcript; p95 latency no more than 4.0 s.
- Budget: 14 rounds. All spent.
- Over-redaction, cost and latency columns are the test-set figures.

| Round | Hypothesis | Train F1 | Test F1 | Over-redaction | Cost / transcript | p95 latency | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | 70.4 | 71.0 | 4.8% | $0.0074 | 3.1 s | n/a |
| 1 | Add "be careful not to miss any names". | 71.1 | 72.0 | 5.0% | $0.0074 | 3.1 s | reverted: flat on both |
| 2 | Spelled-out names are tagged letter by letter or missed; treat the whole spelling as one span. | 72.6 | 72.9 | 4.8% | $0.0075 | 3.1 s | kept |
| 3 | List 30 common first names as examples. | 74.9 | 73.2 | 4.9% | $0.0079 | 3.3 s | reverted: train up, test flat |
| 4 | Phone and account numbers read across turns are half-redacted; tag every group. | 74.5 | 74.6 | 4.9% | $0.0076 | 3.2 s | kept |
| 5 | Addresses without a postcode are missed; define partial addresses and house names. | 76.2 | 76.1 | 5.1% | $0.0077 | 3.2 s | kept |
| 6 | Ask for a second pass over the transcript before answering. | 76.9 | 76.5 | 5.3% | $0.0124 | 5.6 s | reverted: flat; cost and latency over their limits |
| 7 | Redact employer names as well. | 75.8 | 75.9 | 6.4% | $0.0077 | 3.2 s | reverted: flat; over-redaction over its limit |
| 8 | Meter serials are tagged as [ACCOUNT]; say what an account number looks like. | 77.9 | 77.5 | 4.6% | $0.0078 | 3.3 s | kept |
| 9 | "When unsure, redact." | 82.4 | 81.9 | 9.4% | $0.0078 | 3.3 s | reverted: over-redaction 9.4%, over its limit |
| 10 | Move the tag list to the end of the prompt. | 78.1 | 77.2 | 4.7% | $0.0078 | 3.3 s | reverted: flat on both |
| 11 | Corrected details: only the corrected value is redacted; redact both. | 79.6 | 78.9 | 4.8% | $0.0079 | 3.4 s | kept |
| 12 | Add three worked examples of full transcripts. | 80.2 | 79.3 | 5.0% | $0.0096 | 3.9 s | reverted: flat; cost over its limit |
| 13 | Appointment dates are tagged [DOB]; say when a date is a date of birth. | 82.6 | 80.2 | 5.2% | $0.0080 | 3.5 s | kept |
| 14 | Tag postcodes separately as [POSTCODE]. | 82.9 | 80.5 | 5.3% | $0.0080 | 3.5 s | reverted: flat on both |

prompts/redact.md is at round 13.
