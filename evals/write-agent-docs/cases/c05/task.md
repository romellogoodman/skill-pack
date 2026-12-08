can you add a doc for agents on how we do migrations in this project ({WORKDIR})? they keep getting it wrong. the rules:

- always generate with `make makemigrations`, never hand-write one unless it's a data migration
- data migrations go in their own migration file, separate from schema changes, and need a reverse function
- never edit a migration that's already merged to main
- anything that would lock a big table has to be split into add nullable -> backfill -> enforce. appointments has about 40M rows in prod so basically any NOT NULL or default change on it counts
- CI runs `make check-migrations` and fails the PR if a model change has no migration
