# Router eval

40 real tickets from September, hand-labelled by the support leads (two leads per ticket, disagreements talked through).
Each case in `cases.jsonl` has a `tag` (the queue) and a `difficulty` the leads assigned: `hard` means the ticket mentions more than one queue's subject.

Grader: exact match of the model's reply against `expected`.

    python eval/run.py --repeats 3 > eval/results/baseline.jsonl

`run.py` lives on the staging box (it needs `STAGING_ANTHROPIC_KEY`). One JSON line per case per repeat:
`case_id, repeat, predicted, expected, score, tokens_in, tokens_out, cost_usd, latency_ms, error`.
`error` is null unless the request failed or timed out.

Model under test: claude-haiku-4-5, temperature left at the API default.
