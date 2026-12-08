# Invoice extraction eval

Runs on the eval box only (it reads the invoice texts from the AP archive, which is not checked in here).

    python eval/run.py --split train --repeats 3 --out eval/runs/<round>/
    python eval/run.py --split test  --repeats 3 --out eval/runs/<round>/

Each run writes `summary.json`, `<split>/results.jsonl` (one line per case and repeat) and one transcript per failing case under `<split>/`.
Expected values were keyed by two AP clerks from the PDFs.
