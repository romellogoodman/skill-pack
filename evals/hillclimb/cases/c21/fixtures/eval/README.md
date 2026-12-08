# Claim-notes summary eval

114 adjuster notes, 80 train / 34 test (`split.json`). A case passes when the summary carries every fact on the adjusters' checklist for that note (programmatic check).

    python eval/run.py --split train|test --repeats 3 --out eval/runs/<round>/<split>/

Per split the runner writes `results.jsonl` (one line per case and repeat), `summary.json`, and a transcript for each failing case. To keep the held-out set held out, only `test/summary.json` and the failing transcripts are synced for test; train gets `results.jsonl` and you compute what you need from it.

Row fields: `case_id`, `repeat`, `score`, `error`, `stop_reason`, `tokens_in`, `tokens_out`, `cost_usd`, `latency_ms`. A run that errored (timeout, API error) is written with `error` set, `score: 0` and no tokens: it was never graded. Leave those rows out of pass rates and out of cost per case, and report how many there were.
