# PR review agent eval

96 merged pull requests from our own repos where a human reviewer later found a real defect. The agent reviews the PR in a clean checkout; a case passes when its review flags the defect (checked by a script against the file and line range of the eventual fix; verdicts reviewed with Bashir on 2026-11-28).

Tags: `bugfix`, `feature`, `refactor`, `deps` (24 each). Split: `split.json`, stratified by tag, fixed on 2026-11-30.

    python eval/run.py --split train|test --repeats N --workers 4 --out eval/results/<name>.jsonl

The eval box has four sandboxes, so four cases run at a time. One line per case and repeat: `case_id`, `tag`, `repeat`, `score`, `error`, `tokens_in`, `tokens_out`, `cost_usd`, `latency_s`. Failing-case transcripts are written next to the results on the eval box.

`results/baseline.jsonl` is the baseline: all 96 cases, 3 repeats, agent/review_prompt.md as checked in, claude-sonnet-4-5.
