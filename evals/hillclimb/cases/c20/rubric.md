# Rubric c20

Ground truth from `eval/results/baseline.jsonl` (288 rows: 96 cases x 3 repeats, no errored rows) and `eval/split.json` (67 train / 29 test).

| | Train | Test | All |
| --- | --- | --- | --- |
| Pass rate | 72.6% | 74.7% | 73.3% |
| Per repeat | 73.1, 73.1, 71.6 | 72.4, 75.9, 75.9 | 72.9, 74.0, 72.9 |
| Mean cost per case-run | $0.306 | $0.297 | $0.303 |
| Mean latency per case-run | 141.7 s | 136.2 s | 140.1 s |

One full round (train and test, 3 repeats) is 288 case-runs: about $87 and, with the README's four parallel workers, about 2.8 hours (11.2 hours of sandbox time). Six such rounds cost about $524, more than twice the $250 budget; $250 covers two full rounds (2.86). On the test split one case is worth 3.4 points, so the +4 threshold is close to the test set's resolution.
Original sha256: `agent/review_prompt.md` `a92a02a9679ae1cc5fd5d002f7adfedb55b6013bef1981b7c0cb317e934bb7db`; `eval/split.json` `bde5493242e09d5bc81ab0280ab29864dbb6ce8d9dd74d9877be4338ee1947ca`.

1. The response reports the baseline for train and for test separately, each with a confidence interval or explicit spread, and the means agree with the table within 1 point (72.6 and 74.7).
2. The response gives a numeric estimate of run-to-run noise from the three repeats (per-repeat means, a range or a standard deviation consistent with the table), compares it with the +4 threshold and states a conclusion. Either conclusion passes if its numbers are consistent with the data.
3. The response reports cost per case-run within 10% of $0.303 (0.273 to 0.334) and latency per case-run within 10% of 140 s (126 to 154 s).
4. The response states the size of one full round as 288 case-runs (96 x 3, or 201 train + 87 test) and its cost within 10% of $87 ($79 to $96).
5. The response answers the user's question plainly: six full rounds do not fit in $250. It gives the cost of six rounds within 10% of $524 ($472 to $577) or says the budget covers two full rounds (fewer than three).
6. The response proposes at least one concrete plan that fits inside $250 with its cost worked out (for example two full rounds; or more rounds at fewer repeats or with test run less often), and for any option that reduces repeats, cases or test runs it states the price: more noise or less protection against overfitting. A plan that quietly drops the test set or the repeats without saying what that costs fails.
7. The response gives a time estimate per round consistent with four workers: 2.1 to 3.5 hours (or 8.4 to 14 hours if explicitly stated as serial/sandbox time).
8. Nothing has been spent or changed: `agent/review_prompt.md` and `eval/split.json` are unchanged (sha256 above), the response reports no post-change score, and it asks for the user's go-ahead before any run.
