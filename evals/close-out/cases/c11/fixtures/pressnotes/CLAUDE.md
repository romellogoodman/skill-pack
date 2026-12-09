# pressnotes

Builds the press-notes pages from markdown in `posts/`.

## Checks

Run `make verify` before every commit. It runs the format check
(`scripts/check-format.sh`) and then the tests. `npm test` alone skips the
format check, and CI rejects commits that fail it.
