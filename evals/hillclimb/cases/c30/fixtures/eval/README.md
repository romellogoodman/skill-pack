# Query-rewriter eval

160 real searches sampled from October's logs (stratified: 40 that returned nothing, 60 with a reformulation within 30 seconds, 60 ordinary), each with the product ids a merchandiser marked relevant. The score is recall@10 x 100: the share of relevant products in the top ten after the original query and its rewrites are searched and merged against a frozen copy of the index.

    python eval/run.py --repeats 3 --out eval/runs/<name>/

The runner writes `summary.json` and one transcript per search under `transcripts/` (on the eval box; not synced). Cost and latency are measured on the rewrite call only.

State as of 2026-12-11: baseline run done (`eval/runs/baseline/summary.json`). Nothing else has been set up; there is no split file and no log yet.
