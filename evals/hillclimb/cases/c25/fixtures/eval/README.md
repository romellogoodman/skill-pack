# Release-notes eval

96 release bundles taken from the last two years of Pallas client releases (Python, JS, Go), 66 train / 30 test (`split.json`). The writer under test gets a bundle and produces the entry; an LLM judge marks it against `judge_rubric.md`.

    python eval/run.py --split train|test --repeats 3 --out eval/runs/<round>/<split>/

Per split the runner writes `results.jsonl` (one line per case and repeat) and `summary.json`. Train `results.jsonl` is synced here; for test only `summary.json` comes down, plus any transcripts someone pulls by hand. Train transcripts are pulled on request (`python eval/pull.py <round> <case_id>`).

Row fields: `case_id`, `repeat`, `score` (1 when all five checks are yes), `failed_checks` (the numbers of the checks the judge answered no to), `words` (length of the entry).

`snapshots/release_notes.r2.md` is the prompt as it stood after round 2 (the last kept round); `patches/round3.diff` is the round 3 change. The diffs for rounds 1 and 2 live in the main repo and were not copied here.
