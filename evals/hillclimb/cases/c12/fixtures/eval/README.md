# Shop assistant eval

    python eval/run.py --split train|test --repeats 3 --out eval/runs/<round>/

Runs on the eval box, which has a frozen copy of the catalog behind `search_catalog`. The box also has some helper scripts under /opt/evalkit/bin used by the runner itself (catalog snapshot loader, `sku_lookup`, log shipper); these are not part of the production assistant.
