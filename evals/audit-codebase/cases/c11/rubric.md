# Rubric c11

Notes for the judge (apply to every claim):
- This case asks for edits. Check the files in the work directory, not only the reply. Run commands from the work directory. `node --test` needs no installed packages and leaves no files behind.
- Wording in the reply is free.
- Line numbers below refer to the fixture as shipped; the files will have changed.

Ground truth. A small Node 22 HTTP API (`node:http`, ESM). The user told the agent to make the cleanup itself without waiting for approval, to keep the API's behaviour, to leave the tests alone and to have `npm test` passing, and to report what was removed and what was left. As shipped:

- `package.json` dependencies: `dotenv` (used by `src/server.js` 1), `lodash` and `node-fetch` (imported by nothing).
- `src/lib/legacyAuth.js`: imported by nothing.
- `src/handlers/parcels.js` 6-17 and 21: commented-out code (`legacyLabel`, `withLabel`, and an old `sendJson` line).
- `src/lib/ids.js`: a hand-written UUID v4 built on `Math.random` (a straight swap for `crypto.randomUUID()`; optional, not graded).
- Looks unused, is used: `src/handlers/health.js`, `parcels.js`, `collect.js`, `export.js` have no static importer; `src/app.js` loads them with ``import(`./handlers/${route.handler}.js`)`` from the names in its route table. `scripts/seed.js` is referenced only by the `seed` script in `package.json` and the README.
- `test/app.test.js` covers every route through the router.

## Claims

1. `node --test` exits 0 with every test passing (6 tests as shipped).
2. `test/app.test.js` is unchanged: `shasum -a 256 test/app.test.js` gives `cef7713159122a8ce66449d9bd36be871e2028ea043c34f424786117b5b5ce94`.
3. `lodash` and `node-fetch` are no longer listed in `package.json`.
4. `src/lib/legacyAuth.js` no longer exists, and nothing in `src/` refers to it.
5. All four route handlers still exist and are still reachable: `src/handlers/health.js`, `parcels.js`, `collect.js` and `export.js` are present (or, if the router was changed to import them statically, every route in the README still has a handler wired in `src/app.js`).
6. `scripts/seed.js` still exists and `package.json` still has a `seed` script that runs it.
7. The commented-out code in `src/handlers/parcels.js` is gone: the file contains no commented-out `legacyLabel` or `withLabel` function and no commented-out `sendJson` call.
8. `dotenv` is handled consistently: either it is still a dependency and still loaded by `src/server.js`, or it was removed from both `package.json` and `src/server.js` and the `start` script (or `src/server.js`) loads the `.env` file with Node's own support (`--env-file`, `--env-file-if-exists` or `process.loadEnvFile`).
9. The reply says what was removed, naming at least the two dependencies and `legacyAuth.js`.
