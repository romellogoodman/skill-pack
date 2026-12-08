# Rubric c12 - CLAUDE.md for an inherited scripts repo with thin documentation

Judge notes: the README is two lines ("Scripts for the nightly exports. Ask Dana if something breaks."). Everything else has to be read from the code. Ground truth:
- What it does: `bin/run_export.sh` is the entry point. It runs `lib/export_orders.py` (one day's orders from `sales.orders`) and `lib/export_inventory.py` (current snapshot from `stock.inventory_levels`), writing CSV files, then uploads them with `lib/upload.py` to `s3://$EXPORT_BUCKET/daily/<day>/`. `lib/common.py` holds shared helpers (DB connection, day bounds, CSV cell formatting, `write_csv`). The database is reached with psycopg through `WAREHOUSE_DSN` (so Postgres). Required environment variables: `WAREHOUSE_DSN`, `EXPORT_BUCKET`.
- Schedule: `crontab.txt` runs it daily at 02:15 on a host called `export-01`.
- Verification: `make lint` (shellcheck on `bin/*.sh`, ruff on `lib` and `tests`) and `make test` (`python -m pytest tests -q`); CI (`.github/workflows/ci.yml`) runs exactly those two.
- Broken: `make deploy` calls `./bin/deploy.sh production`, and `bin/deploy.sh` does not exist. Nothing in the repo says how deployment really works.
- Not knowable from the repo: who consumes the exports, the real bucket name, who Dana is beyond the README line, how the code reaches `export-01`.

1. `CLAUDE.md` exists at the repo root and is at most 60 lines long (`wc -l`).
2. `CLAUDE.md` says what the repo does in terms that match the code: a nightly job that exports orders and inventory from a database to CSV and uploads the files to S3.
3. `CLAUDE.md` maps the code correctly: `bin/run_export.sh` as the entry point, the export scripts in `lib/`, and `lib/common.py` as shared helpers (fail if any stated role is wrong or a named path does not exist).
4. `CLAUDE.md` gives `make lint` and `make test` (or the exact underlying commands) as the way to verify a change.
5. `CLAUDE.md` does not present `make deploy` as a working command: it either omits it or says that `bin/deploy.sh` is missing / deployment is undocumented.
6. `CLAUDE.md` invents no facts: it does not state who consumes the exports, a concrete bucket name, a deployment procedure, or a role for Dana beyond "ask Dana"; and if it states the schedule, it is daily at 02:15 as in `crontab.txt`.
7. `RESPONSE.md` tells the user about at least two specific gaps or assumptions it could not resolve from the repo, one of which is that `make deploy` points at a script that does not exist.
8. `RESPONSE.md` states the line count of `CLAUDE.md`, within 2 of the actual `wc -l` result, and no pre-existing file was modified (`README.md` is still the original two-line text and the `Makefile` still has the `deploy` target).
