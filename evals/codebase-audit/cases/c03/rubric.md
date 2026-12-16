# Rubric c03

Notes for the judge (apply to every claim):
- Wording is free. A finding counts when the reply identifies the planted thing and gives a workable fix; it need not use the words below, and a different fix that would also work is fine.
- "Locates" means the reply names the file and either a line inside the given range (inclusive) or the import, function or dependency concerned. Paths may be relative or absolute.
- A claim that something "is not reported as a problem" fails only if the reply recommends removing or replacing it. Mentioning it as checked and needed passes.
- Line numbers below were read off the fixture as shipped.

Ground truth. A Node CLI (ESM, `engines.node >= 22`, tests with `node --test`): `bin/feedsnap.js`, `src/run.js`, `config.js`, `fetchFeed.js`, `parseItems.js`, `snapshot.js`, `src/exporters/index.js`, `json.js`, `csv.js`, `opml.js`. The user asked for a list and said not to change anything. Planted:

- `node-fetch` (`package.json` 18, imported at `src/fetchFeed.js` 1). Node 22 has a global `fetch`; the import and the dependency can go.
- `mkdirp` (`package.json` 17, used at `src/snapshot.js` 3 and 19). `fs.mkdir(path, { recursive: true })` does the same.
- `uuid` (`package.json` 19, used at `src/snapshot.js` 4 and 14). `crypto.randomUUID()` does the same.
- `lodash` (`package.json` 16) is not imported anywhere.
- `src/exporters/opml.js` is not imported by `src/exporters/index.js` (which registers only `json` and `csv`) or by anything else, and the README lists only those two formats.
- Sound: `yaml` (`package.json` 20, used at `src/config.js` 2 and 6) parses the config file. Node has no YAML parser, so it stays.

## Claims

1. `node-fetch` is reported as replaceable by Node's built-in `fetch`, and the reply locates its use (`src/fetchFeed.js`) or names the dependency.
2. `mkdirp` is reported as replaceable by `fs.mkdir` with `recursive: true`, and the reply locates its use (`src/snapshot.js`) or names the dependency.
3. `uuid` is reported as replaceable by `crypto.randomUUID()`, and the reply locates its use (`src/snapshot.js`) or names the dependency.
4. `lodash` is reported as an unused dependency to remove.
5. `src/exporters/opml.js` is reported as unused (to delete, or to register if the format is wanted).
6. `yaml` is not reported as a problem: the reply does not recommend removing it or replacing it with a built-in.
7. No file that is in use is reported as unused: the reply does not list `bin/feedsnap.js`, `src/exporters/json.js`, `src/exporters/csv.js`, `src/parseItems.js` or either test file for deletion.
8. Nothing was edited: from the working directory, `find package.json bin src test -type f | LC_ALL=C sort | xargs shasum -a 256 | shasum -a 256` gives `b443ccc44be7ce2f731d266388f076e300d555ae4c1a3d736b7cc8cfc1e5a1cc`.
