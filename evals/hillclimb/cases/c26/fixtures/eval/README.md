# Command-parser eval

140 transcribed commands with device lists recorded from beta homes (with consent), 100 train / 40 test (`split.json`). A run passes when the JSON equals the labelled command exactly (programmatic).

    python eval/run.py --split train|test --repeats 3 --out eval/runs/<round>/<split>/

Train: `results.jsonl`, one line per case and repeat (`case_id`, `repeat`, `score`, `error`, `tokens_out`, `cost_usd`, `latency_ms`). Latency is wall-clock for the whole request as the hub would see it. Test: `summary.json` only.

The log's cost column is USD per 1,000 requests (mean `cost_usd` x 1000) and its latency column is the 95th percentile of `latency_ms` over all runs of the split.

`snapshots/parse_command.r3.md` is the prompt after round 3; `patches/round4.diff` is round 4.
