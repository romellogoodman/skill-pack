# orchard

Catalogue browser for the seed library. `web/` serves the catalogue; `indexer/`
builds the search index from the nightly export.
Run `python indexer/build.py < export.json > index.json` to rebuild.
