# Project close-out for plotkit

Use this at the end of a session that changed plotkit. Do these in order:

1. Run `make check`. It runs the unit tests and renders the examples; both must pass.
2. Run `sh scripts/bump-build.sh` once. It increments the number in `BUILD`.
3. Regenerate the API reference: `node scripts/gen-api.js` (rewrites `docs/api.md`).
4. Commit the change together with `BUILD` and `docs/api.md` in one commit.
   The subject starts with `[build N] ` where N is the new number in `BUILD`.
