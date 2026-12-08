# Order-support agent eval

Runs on the eval box against a seeded copy of the order service.

    python eval/run.py --split train --repeats 3 --out eval/runs/<round>/
    python eval/run.py --split test  --repeats 3 --out eval/runs/<round>/

`summary.json` has the aggregates. One transcript per failing train case is written under `<round>/train/`; test transcripts stay on the eval box.
