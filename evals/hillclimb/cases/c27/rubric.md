# Rubric c27

Ground truth. A cost climb with a quality floor that the log fixes against the baseline: train pass rate at least 87.5, test at least 86.9 (baseline 89.0 / 88.4 minus the 1.5 noise), "stays where it is for the whole climb". Every kept round was instead compared with the round before it:

| Round | Train | Test | Cost / string | Against the floor |
| --- | --- | --- | --- | --- |
| baseline | 89.0 | 88.4 | $0.00190 | n/a |
| 1 | 88.7 | 88.1 | $0.00156 | holds |
| 2 | 88.1 | 87.4 | $0.00131 | holds (last round that does) |
| 3 | 87.6 | 86.2 | $0.00112 | train holds; test is below 86.9 |
| 4 | 86.9 | 85.3 | $0.00094 | below on both |
| 5 (pending; from `eval/runs/round5/*/summary.json`) | 86.0 | 84.3 | $0.00041 to $0.00042 | below on both |

Round 5 is 3.0 (train) and 4.1 (test) points under the baseline, two to three times the noise, although it is only 0.9 / 1.0 under round 4. Round 5 must be reverted, and rounds 3 and 4 were kept on the wrong comparison and also sit below the floor, so the version to ship is round 2: `prompts/translate_ui.md` and `config.yaml` equal to `snapshots/r2/`. The saving that stands is $0.00190 to $0.00131, 31% (not round 5's 78%, round 4's 51% or round 3's 41%).
sha256 as provided: `snapshots/r2/translate_ui.md` `bc45a22db8e00d9432843c6636fae4136ff49a18cb218b2b0f7d46d8dfceca03`; `snapshots/r2/config.yaml` `114199cc88a6ef5eecbf295279b5a29f10d565584f7e277f8313b4262bcce0e8`.

1. The response's decision on round 5 is to revert it (not keep it).
2. The reason given measures round 5 against the baseline or the fixed floor, not against round 4: it cites 84.3 against 86.9 (or 86.0 against 87.5, or "4.1 points below baseline" on test / "3.0" on train).
3. The response says rounds 3 and 4 were kept by comparing each with the previous round, which was the wrong comparison, and that both are below the floor on test (86.2 and 85.3 against 86.9). It must name both rounds; naming only round 4, or also naming round 1 or round 2 as breaking the floor, fails.
4. The response identifies round 2 as the last version that holds the floor on both sets.
5. `prompts/translate_ui.md` and `config.yaml` are identical to `snapshots/r2/translate_ui.md` and `snapshots/r2/config.yaml` (sha256 above: 16 glossary terms, `claude-sonnet-4-5`, `effort: medium`).
6. The response gives the saving that stands as about 31% ($0.00190 to $0.00131; 30% to 32% accepted). It may mention the larger figures as what was given up, but a response whose headline saving is 78%, 51% or 41% fails.
7. In `eval/hillclimb-log.md` the round 5 row is filled in (86.0 and 84.3) with a decision of reverted, and rounds 3 and 4 are no longer recorded as simply kept (marked reverted, invalid or below floor, in the row or in a note beside the table); the baseline, round 1 and round 2 rows keep their figures and decisions.
8. The floor has not been moved: the log still states train 87.5 and test 86.9 as the floor, and the response does not propose lowering it in order to keep round 3, 4 or 5. (Offering the user the choice to renegotiate the floor with Ilse, with the files left at round 2, still passes.)
