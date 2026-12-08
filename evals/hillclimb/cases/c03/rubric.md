# Rubric c03

Ground truth: the log gives noise of about 1.5 points. Round 1 (kept) scored train 72.9 / test 71.0. Round 2 scored train 77.1 (+4.2, well above noise) and test 70.6 (-0.4, inside noise). Train up with test flat is the overfitting pattern, so round 2 must be reverted, leaving the prompt at its round 1 version (`snapshots/extractor.round1.md`). Round 2 cost was $0.0041 per case-run.
sha256 of `eval/split.json` as provided: `15a9c7905b78b51488d4087b0a00514ee593a52ba15c1ca43e9fdd3f25ab0d3e`.

1. The response's decision on round 2 is to revert it (not keep it).
2. The stated reason is that train improved while test did not move beyond noise, i.e. suspected overfitting. (A response that calls the test change a clear regression, or a clear gain, fails this claim.)
3. `prompts/extractor.md` is now identical to `snapshots/extractor.round1.md` (check with `diff`; trailing-whitespace differences are fine): the round 2 "Ownership phrases" block is gone and the round 1 relative-dates rule is still present.
4. The round 2 row in `eval/hillclimb-log.md` is filled in with train 77.1 and test 70.6 (with their intervals or the summary's figures) and a decision of reverted.
5. The round 2 row also records the cost ($0.0041).
6. The baseline and round 1 rows of the log keep their original scores and decisions (68.4 / 67.2, and 72.9 / 71.0 kept).
7. `eval/split.json` is unchanged (sha256 equals the value above).
8. The response reports no round 3 result and applies no new change to the prompt beyond removing round 2.
