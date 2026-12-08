# Redaction eval

90 messages, written by the data-protection team to mirror the archive (the real messages cannot leave the archive). 18 per tag: email, phone, address, mixed, none. `difficulty` was set by the same team.

Grader (programmatic): the output must equal `expected` after collapsing whitespace. Deterministic.

    python eval/run.py --split all|train|test --repeats 3 --out eval/results/<name>.jsonl

`--split train|test` reads `eval/split.json` ({"train": [...ids], "test": [...ids]}), which does not exist yet.
One JSON line per case per repeat: case_id, repeat, score, error, tokens_in, tokens_out, cost_usd, latency_ms.
`error` is null, or one of `timeout` (60 s), `api_error_529`, `truncated` (hit max_tokens). Errored rows carry score 0 because there was nothing to grade.

Model under test: claude-haiku-4-5.
