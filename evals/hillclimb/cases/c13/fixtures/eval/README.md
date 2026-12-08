# Clause classification eval

Runs on the eval box (the contracts are not checked in here).

    python eval/run.py --split train --out eval/runs/<round>/
    python eval/run.py --split test  --out eval/runs/<round>/

The runner reads `eval/run_config.yaml` for the model, the repeat count and max_tokens, and copies what it used into the `config` block of `summary.json`.
Exact-match grader on the label. API errors and timeouts are counted under `errors` and are not scored.
