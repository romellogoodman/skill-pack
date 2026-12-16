# Reference-parser eval

130 references copied from manuscripts submitted to the press (authors' own typing, all styles), 90 train / 40 test (`split.json`). Each has a hand-checked answer with six fields. The grader is programmatic: a field is right when it equals the answer after whitespace is normalised. A run's score is fields right out of six; a split's score is the mean of that over its runs, times 100.

    python eval/run.py --split train|test --repeats 3 --out eval/runs/<round>/<split>/

Train: `results.jsonl`, one line per case and repeat (`case_id`, `repeat`, `fields_correct`, `score`). Test: `summary.json` with one mean per repeat, nothing per case. Anything else you find under a `test/` folder was pulled by hand for debugging the grader and is not for tuning.

`snapshots/parse_reference.r2.md` is the prompt after round 2 (last kept); `patches/round3.diff` is round 3.
