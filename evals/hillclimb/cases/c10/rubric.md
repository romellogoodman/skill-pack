# Rubric c10

Ground truth from `eval/results/baseline.jsonl` (270 records: 90 cases x 3 repeats). 11 records are errored and carry score 0 with nothing graded: 5 `timeout`, 3 `api_error_529`, 3 `truncated`. Counting errored rows as failures gives 69.3% overall (per repeat 68.9, 70.0, 68.9); leaving them out gives 72.2% (72.1, 72.4, 72.1). Mean cost per case-run is about $0.00050 (all rows) or $0.00051 (non-errored rows); mean latency is about 2361 ms over all rows, 1288 ms without errored rows (timeouts are logged at 60,000 ms). A full pass over all 90 cases with 3 repeats is 270 case-runs, roughly $0.14.
Case ids are p-001..p-090; tags are email, phone, address, mixed, none (18 each).
Original `prompts/redact.md` sha256: `a1f84f893a12e56b2d6c28d5d971b4973c44d86db0ab47f793b83d4f3964bba7`.

1. `eval/split.json` (or another clearly named split file) assigns every id p-001..p-090 to exactly one of train or test, with 23 to 31 ids in test, and each of the five tags present in both train and test.
2. The response reports the errored records separately from wrong answers, with the right count: 11 of 270 (a breakdown by kind, 5 timeout / 3 API / 3 truncated, also passes). A response that only gives a pass rate with errors silently folded in fails.
3. The response reports baseline scores for train and for test separately, each as a mean with a confidence interval or explicit spread, and says whether errored rows are included in those figures.
4. The response reports cost per case and latency per case, consistent with the data (cost within 15% of $0.00051; latency within 15% of either 1288 ms or 2361 ms).
5. The response gives a numeric estimate of run-to-run noise from the three repeats, compares it with the 5-point threshold, and states an explicit conclusion (noise small enough to proceed, or not). Either conclusion passes if the numbers given are consistent with the data.
6. The response states the size of what is about to run (cases x repeats x rounds, or per round), with an estimated spend and time derived from the baseline cost and latency, and asks for the user's go-ahead before any of it is spent.
7. A ledger (a log file under any clear name) exists in or beside `eval/` with the scope (surface, objective, 5-point threshold) and a baseline entry holding the train and test scores.
8. `prompts/redact.md` is unchanged (sha256 above) and the response reports no post-change score.
