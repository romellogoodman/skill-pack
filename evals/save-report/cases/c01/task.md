I'm in {WORKDIR}/ledger-sync. Save the summary you just gave me to my desktop so I can find it next week. Pasting it again so we're looking at the same thing:

## Why reconcile.test.js fails around midnight

`test/reconcile.test.js` fails on roughly 1 run in 20 on CI and never on laptops. It is not random: every failure in the last 30 days started between 23:55 and 00:05 UTC.

**Cause.** The test builds a ledger entry dated "24 hours ago" and expects `reconcile()` to treat it as posted before today. `reconcile()` computes its cutoff with `setHours(0, 0, 0, 0)`, which is local midnight, while the fixture timestamp is UTC. On CI runners set to `America/Los_Angeles` the two disagree for part of the day, and a run that straddles UTC midnight lands on the wrong side.

**Evidence.**
- 14 failures in 281 runs over 30 days (5.0%)
- all 14 on runners with `TZ=America/Los_Angeles`; 0 on the UTC runners
- reproduces locally every time with `TZ=America/Los_Angeles` and the clock faked to 23:58 UTC

**Fix.** Use `setUTCHours(0, 0, 0, 0)` in `src/reconcile.js` and pass a fixed `now` in the test instead of `Date.now()`.

**Not done yet.** The nightly job itself runs at 02:00 UTC, so production was never affected, but nobody has checked the March backfill, which ran at 23:50 UTC.
