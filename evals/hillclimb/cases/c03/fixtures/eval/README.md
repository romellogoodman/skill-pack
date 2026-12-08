# Action-item eval

`python eval/run.py --split train|test --repeats N --out eval/results/<round>/`

The runner writes `summary.json` (aggregates for both splits) and train transcripts under `train/`. Test transcripts go to the eval box only (`/srv/fieldnote-eval/test-transcripts`), not into this repo.
Round snapshots of the prompt are in `snapshots/`, the diff for each round in `patches/`.
