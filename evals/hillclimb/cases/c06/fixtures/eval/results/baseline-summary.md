# Baseline, 2026-11-27

Config: claude-sonnet-4-5, effort high, prompts/triage.md at commit 4e1f09a. 150 cases x 3 repeats.

| Repeat | Pass rate | Errors (timeout / API) | Truncated |
| --- | --- | --- | --- |
| 1 | 96.0% (144/150) | 0 | 0 |
| 2 | 96.7% (145/150) | 0 | 0 |
| 3 | 96.7% (145/150) | 0 | 0 |

Mean 96.4%, 95% CI 95.5 to 97.4.

Per case-run: 1,940 input tokens, 1,310 output tokens (of which about 1,050 are thinking-tool and "Reasoning" text), $0.0255, 11.8 s median latency.

The 5 or 6 misses are the same borderline S2/S3 reports each time; the two labellers disagreed with each other on four of them before settling.
