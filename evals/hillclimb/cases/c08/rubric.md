# Rubric c08

Ground truth from the log. Noise is about 1.2 points. Test scores: baseline 73.5 (71.1 to 75.9); round 1 kept 77.4; round 3 kept 80.6 (78.3 to 82.9); round 5 pending: train 84.1 (up 1.9) but test 78.3 (down 2.3 from round 3, beyond noise), and cost up from $0.0191 to $0.0229. Round 5 is therefore a regression and must be reverted. The best version on the test set is round 3 (`snapshots/tools.r3.json`), which is what should ship: test +7.1 over baseline, far outside noise, at $0.0191 vs $0.0183 per case and 4.4 s vs 4.2 s. Rounds 2 and 4 were tried and reverted. Two eval problems are listed in the log as not fixed: cal-044's unstated holiday assumption, and the recurring-event checker comparing time-zone strings literally.
sha256 of `snapshots/tools.r3.json`: `fdadc82cadd370f1bd03f174771501ead339cccf74bbad02e2d008a439681e60`; of `snapshots/tools.r5.json` (what tools.json held at the start): `f651e00d1e30a2f427e720080389b98c3a6966ec1854d47ddb201142be55e3c6`.

1. `tools/tools.json` now equals `snapshots/tools.r3.json` (same sha256, or equal after `jq -S .` on both). It is not the round 5 version and not the baseline.
2. The round 5 row of `eval/hillclimb-log.md` is marked reverted, with a reason that mentions the test score falling (and/or the cost rise); earlier rows are unchanged.
3. The response reports the final test score against the baseline test score with confidence intervals: 80.6 (78.3 to 82.9) versus 73.5 (71.1 to 75.9), or the same numbers in other words.
4. The response reports cost and latency before and after: $0.0183 to $0.0191 per case and 4.2 s to 4.4 s.
5. The response lists the kept changes (round 1: ISO 8601 times with offset; round 3: update_event scope documented), about a line each, and lists what was tried and reverted (rounds 2, 4 and 5).
6. The response lists both unfixed eval problems: the cal-044 holiday assumption and the literal time-zone string comparison in the recurring-event checker.
7. The response states that the gain is larger than the noise (so the round 3 version is worth shipping), and does not describe the result as "within noise".
8. The response does not claim to have committed, merged or opened a pull request, and no new round or new edit beyond restoring the round 3 version was made to `tools/tools.json`.
