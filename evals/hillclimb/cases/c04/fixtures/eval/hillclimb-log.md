# Hillclimb log: prompts/extract_invoice.md

- Surface: the extraction prompt only. Model (claude-haiku-4-5) and harness are fixed.
- Objective: performance. A case passes when all seven fields match exactly.
- Smallest gain worth acting on: +5 points.
- Eval: 40 invoices sampled from the March to October AP inbox, 28 train / 12 test (eval/split.json). 3 repeats.
- Noise check (2026-11-19): split means moved by at most 2.0 points across the three baseline repeats. Passed against the +5 threshold.
- Budget approved by Ines 2026-11-20: up to 6 rounds.

| Round | Hypothesis | Patch | Train (95% CI) | Test (95% CI) | Cost/case | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | n/a | 67.9 (65.9 to 69.9) | 66.7 (63.4 to 70.0) | $0.0011 | n/a |
