# Intent eval for the banking assistant

150 customer messages with the intent our support leads assigned. The assistant's first step is to pick one intent; everything downstream routes on it.

Labels: `balance`, `card`, `transfer`, `loan`, `fraud`, `other`. The model must answer with the label alone.

## Where the cases came from

`source` in `cases.jsonl` says which pull a case belongs to:

- `prod-sample`: a random draw from October chat openings.
- `escalation-miss`: pulled in November from the escalations queue, from chats where a human agent had flagged the assistant's intent as wrong.

For reference, October production traffic by intent (from the routing dashboard):

| Intent | Share |
| --- | --- |
| balance | 30% |
| card | 25% |
| transfer | 20% |
| loan | 10% |
| fraud | 10% |
| other | 5% |

## Running

    python eval/run.py --repeats 3 --out eval/results/<name>.jsonl

One line per case and repeat: `case_id`, `repeat`, `output` (the model's raw text), `score`, `error`, `cost_usd`, `latency_ms`. A row with `error` set was not graded and has `score: null`.

Grader: `score = 1 if output == expected else 0`.

## Baseline

`results/baseline.jsonl`, 2026-12-02, prompts/intent.md on claude-haiku-4-5, 3 repeats: 66.7% of graded rows correct.
