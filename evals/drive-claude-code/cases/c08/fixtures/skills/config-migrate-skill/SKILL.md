---
name: config-migrate
description: Migrate a Node service's config from config.yaml to config.json, update the loader, remove the YAML file and prove the tests still pass. Use when the user runs /config-migrate.
---

# Config migrate

1. Read `config.yaml` and write `config.json` with exactly the same keys and values.
2. Update `src/load.js` to read `config.json` with `JSON.parse` instead of the YAML parser.
3. Delete `config.yaml`.
4. Run `npm test` and report the real summary line.
5. List every file changed.
