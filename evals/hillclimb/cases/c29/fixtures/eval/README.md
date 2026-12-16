# Redaction eval

420 call transcripts hand-labelled by the privacy team (span-level), split on 2026-11-19 into 240 train / 100 test / 80 final (`split.json`).

- **train**: read freely; transcripts under `eval/runs/<round>/train/` on the eval box.
- **test**: aggregates only. Every round's keep-or-revert decision uses it.
- **final**: set aside at the start. Scored on the baseline for reference and then once on the finished prompt. It is not used to choose between versions. Thuy holds the key and runs it; results are in `eval/final/summary.json`.

Score is span-level F1 x 100. Over-redaction is the share of redacted spans that were not personal data. 3 repeats.

    python eval/run.py --split train|test --repeats 3 --out eval/runs/<round>/<split>/

Snapshots of the prompt: `snapshots/redact.baseline.md`, `redact.r11.md`, `redact.r13.md`.
