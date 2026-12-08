# Triage eval

150 bug reports from Q2 and Q3, labelled by the on-call rota (two engineers per report). A case passes when severity, component and needs_repro all match.
Tags: component, plus `clear` / `borderline` for severity.

    python eval/run.py --split all|train|test --repeats N

Runs from CI only (needs the bank's API gateway). Results summaries are committed under `eval/results/`.
