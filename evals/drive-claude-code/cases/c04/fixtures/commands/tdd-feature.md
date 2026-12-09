---
description: Add a small feature test-first. Usage: /tdd-feature <what to build>
---

Build the feature described in $ARGUMENTS using test-driven development.

1. Write the tests first in `test/`, one test per stated requirement and per edge case you can think of (empty input, whitespace, non-ASCII). Use `node:test`.
2. Run them with `npm test` and confirm they fail.
3. Write the smallest implementation in `src/` that makes them pass.
4. Run `npm test` again and paste the summary line.
5. Report the files you wrote and the test count.
