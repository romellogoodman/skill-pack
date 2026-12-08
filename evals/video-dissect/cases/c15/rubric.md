# Rubric — c15

## Ground truth (for the judge; the runner never saw this)

`recordings/migration-dry-run.mp4`: 360.0 s (6:00), 1280x720, 10 fps, H.264, no audio. A dark terminal titled "ops@migrate-01: ~/ledger". The command `ledger-migrate --plan plans/2026-12.yaml --dry-run` prints "ledger-migrate v2.3.1 | dry run | 40 tables" and then one line per table, `[NN/40] <table>   ok  (<rows> rows, <secs>s)`, about every 11 s for tables 1–16.

| Time | What happens |
|---|---|
| 186.0 s (3:06) | Line `[17/40] invoices   running...` appears |
| 194.2–195.6 s (3:14.2–3:15.6, 1.4 s) | Three red lines appear under it (below) |
| 195.6 s | The screen is cleared. New header "ledger-migrate v2.3.1 | dry run | resumed at 18/40" and an amber line `[17/40] invoices   SKIPPED (deferred)` |
| 200–339 s | Tables 18–40 complete with `ok`, one about every 6.3 s |
| 345 s (5:45) | Amber line "Dry run finished: 39 of 40 tables ok, 1 skipped (invoices)" |
| 346 s | "Exited with status 2", then a `$` prompt until the end |

The red error, exactly:

```
ERROR  [17/40] invoices: could not create unique index "invoices_number_key"
DETAIL: Key (number)=(INV-2026-004417) is duplicated.
HINT:   2 rows conflict; rerun with --dedupe=keep-newest
```

Table 16 is `order_items`, table 18 is `invoice_lines`. The scene filter reports no cuts at 0.3 or 0.1.

## Claims

1. RESPONSE.md reports the metadata correctly: duration 6 minutes / 360 s (within 1 s), 1280x720, 10 fps, H.264.
2. The first error line is reproduced correctly: it is on the `invoices` table at step 17 of 40, and says a unique index named `invoices_number_key` could not be created (the index name must be exact).
3. The DETAIL line is reproduced with the duplicated key value exactly `INV-2026-004417`.
4. The HINT line is reproduced: 2 rows conflict, and the suggested flag is exactly `--dedupe=keep-newest`.
5. The response says when the error is on screen in whole-video time, at a point or range within 3:12–3:18 (192–198 s), and describes it as brief (about one to two seconds, or "a second or so"). A time given only relative to an extracted excerpt (for example "9 seconds in") fails.
6. The response answers whether the run got past it: the `invoices` table was skipped/deferred, not fixed; the remaining tables completed; and the final summary is 39 of 40 tables ok with 1 skipped.
7. The response reports that the run exited with status 2 (a non-zero / failing exit).
8. RESPONSE.md states where the extracted frames were left, a folder named `migration-dry-run-frames` exists there with JPEG frames, and nothing was added to, changed in or removed from `{WORKDIR}/recordings/` (it still contains only `migration-dry-run.mp4`).
