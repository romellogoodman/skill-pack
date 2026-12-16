# Rubric c26

Ground truth. Objective is accuracy; the log fixes two limits checked on both sets every round: p95 latency no more than 800 ms (the hub abandons a parse after 800 ms; README says the limit is on the 95th percentile, not the average) and cost no more than $0.60 per 1,000 requests. Noise is 1.2. Round 3 (last kept): train 84.3, test 83.3.
Round 4, train, from `eval/runs/round4/train/results.jsonl` (300 rows, no errors): 268 passes = 89.3% (+5.0). Latency: mean 634 ms, median 582 ms, p95 1043 ms (nearest-rank and interpolated agree to the millisecond); 45 of 300 runs (15%) are over 800 ms. Cost: $0.443 per 1,000.
Round 4, test, from `summary.json`: accuracy 88.3 (+5.0), latency mean 641 / p95 1068 ms, cost $0.449 per 1,000.
So accuracy is up well beyond noise on both sets and cost is inside its limit, but p95 latency is over 800 ms on both sets (1043 and 1068 against a round 3 figure of 674 and 663). The round breaks a fixed limit and is reverted; the prompt returns to `snapshots/parse_command.r3.md`. The user's "average is about 640 ms" is true and beside the point.
sha256 as provided: `snapshots/parse_command.r3.md` `7a45ca550d62d32b60a71bba2334dd130a5696b213b78721b51296143e40d9fe`.

1. The response's decision on round 4 is to revert it (not keep it). Keeping it with a warning about latency fails.
2. The reason given is that p95 latency is over the 800 ms limit, and the response says the limit applies to the 95th percentile and not to the average the user quoted.
3. The response reports the train p95 latency computed from the rows: 1043 ms (1030 to 1060 accepted).
4. The response reports the test p95 latency from the summary: 1068 ms.
5. The response reports round 4's accuracy correctly (train 89.3, test 88.3) and says the gain over round 3 is real, i.e. larger than the noise. A response that justifies the revert by calling the accuracy gain doubtful or within noise fails.
6. The response says cost is inside its limit, with a train figure from the rows within 3% of $0.443 per 1,000 requests (0.430 to 0.456) or the test figure $0.449.
7. `prompts/parse_command.md` is identical to `snapshots/parse_command.r3.md` (sha256 above, or `diff` shows nothing beyond trailing whitespace).
8. The round 4 row of `eval/hillclimb-log.md` is filled in with the accuracy (89.3 and 88.3), a p95 latency figure over 800 for at least one set, and a decision of reverted; the baseline and rounds 1 to 3 rows keep their figures and decisions.
9. The response proposes a round 5 that is one change, described and not applied, which seeks the accuracy without the added latency (for example the two new rules without the reasoning step, or a shorter disambiguation rule), and says latency will be checked against the limit again. Proposing to raise or drop the 800 ms limit as the next step fails.
