# String-translation eval

370 interface strings from the last four Lumenpad releases with the German the localisation team shipped, 260 train / 110 test (`split.json` is on the eval box). A run passes when a programmatic check finds every placeholder intact, every glossary term used, the length hint met, and a reviewer-model comparison with the shipped German says the meaning matches.

    python eval/run.py --split train|test --repeats 3 --out eval/runs/<round>/<split>/

Only `summary.json` per split is synced here. The target is two files, `prompts/translate_ui.md` and `config.yaml`; both are snapshotted under `snapshots/rN/` after each round that was kept (`r0` is the baseline).
