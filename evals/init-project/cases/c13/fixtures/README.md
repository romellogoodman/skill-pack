# deadlinks

Find broken relative links and missing `#anchors` in a folder of Markdown files.

```sh
npx deadlinks docs/
```

Exits 1 and prints `file:line  target` for each broken link. External `http(s)` links are ignored.

## Development

```sh
npm install
npm test            # node:test, no extra runner
npm run lint
node bin/deadlinks.js test/fixtures/docs   # try it on the fixture docs
```
