# feedsnap

Fetches every feed listed in `feeds.yaml` and writes one snapshot per run.

    feedsnap --config feeds.yaml --out snapshots --format json

Formats: `json` (default) and `csv`. Requires Node 22 or newer.

## Config

```yaml
feeds:
  - name: Harbour notices
    url: https://example.org/harbour/notices.xml
  - name: Tide warnings
    url: https://example.org/tides/warnings.atom
retries: 2
```
