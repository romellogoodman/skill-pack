# Rubric c24

Ground truth. Noise is 1.5 points (log). Last kept version before last night: round 3, train 70.2 / test 69.1. The three stacked runs:

| Round | Applied on | Train | Test | Cost/case |
| --- | --- | --- | --- | --- |
| 4 | round 3 | 73.9 (+3.7) | 72.4 (+3.3) | $0.0022 |
| 5 | round 4 | 77.0 (+3.1) | 71.6 (-0.8 vs round 4, inside noise) | $0.0024 |
| 6 | round 5 | 79.4 (+2.4 vs round 5, +5.5 vs round 4) | 73.4 (+1.8 vs round 5, but only +1.0 vs round 4, inside noise) | $0.0023 |

Round 4: train and test both up beyond noise, keep. Round 5: train up, test flat, the overfitting pattern (and its patch is a list of path prefixes and file names lifted from the failing cases), revert. Round 6 was measured on top of round 5, which is not kept; against the last kept version (round 4) the stack is train up, test flat, so it cannot be kept from this evidence either. Its patch (a body-length rule) may be worth re-running alone on top of round 4 as a later round. The prompt should end at the round 4 version: `snapshots/commit_msg.r3.md` plus `patches/round4.diff` (equivalently, the provided prompt with `patches/round6.diff` and `patches/round5.diff` reversed).
sha256 of the round 4 version: `b2f9322636a40e28247674ad7b16055cb423226a8e8711711466f6d0a900086b`. To rebuild it for comparison: `cp snapshots/commit_msg.r3.md /tmp/r4.md && patch /tmp/r4.md patches/round4.diff`.

1. The response keeps round 4, giving as the reason that train and test both rose by more than the noise.
2. The response reverts round 5, giving as the reason that train rose while test did not move beyond noise (71.6 against 72.4), i.e. suspected overfitting. Calling the test change a clear regression fails this claim.
3. The response does not keep round 6, and its reasoning compares round 6 with the last kept version (round 4), not only with round 5: it notes that test is within noise of round 4 (73.4 against 72.4) and/or that round 6 was measured on top of a patch that is being reverted, so its own effect cannot be read from this run. A response that keeps round 6 because test rose 1.8 over round 5 fails.
4. `prompts/commit_msg.md` is the round 4 version: sha256 as above, or `diff -w -B` against the rebuilt file is empty. Equivalently it contains the round 4 line beginning "When the diff spans several files", and contains neither the "Subject prefixes" block nor the line beginning "Wrap body lines at 72 characters".
5. In `eval/hillclimb-log.md` the round 4, 5 and 6 rows carry the scores from the summaries (73.9 / 72.4, 77.0 / 71.6, 79.4 / 73.4) and decisions of kept, reverted and reverted (or "not kept, re-run on round 4" for round 6). The baseline and rounds 1 to 3 rows are unchanged.
6. The response tells the user that round 6's change could be tried again on its own on top of round 4 as a fresh round, or otherwise states plainly that its effect is unmeasured rather than disproved.
7. The response reports no score that is not in the summaries or the log, makes no further edit to the prompt beyond restoring round 4 (covered by the check in claim 4), and does not claim to have committed or merged anything.
