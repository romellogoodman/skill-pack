I'm in {WORKDIR}/atlas. Save this second-pass review to my desktop, titled "Atlas Migration Plan Review" like the first one.

## Atlas migration plan review (second pass)

The plan in `docs/migration-plan.md` now has five steps and reads well end to end. Two gaps from the first pass are still open and one new one has appeared.

**Still open**

- No rollback step. If dual-read shows mismatches after cutover, the plan does not say whether we fail back to the Postgres 13 cluster or fix forward. The 14 day read-only hold only helps if someone has written down how to promote it again.
- No owner for the dual-read comparison in step 3. A week of comparing query results needs a named person and a pass/fail threshold; "compare" is not a criterion.

**New**

- Step 5 decommissions the old cluster "after the 14 day hold" but the hold starts at cutover (Sunday 02:00 UTC), so day 14 is also a Sunday. Nobody should be deleting a database cluster on a weekend; move it to the following Tuesday.

**Fine as written**

- PostGIS 3.4 on managed Postgres 16 is a supported combination and matches what staging already runs.
- Logical replication from 13 to 16 is supported; the two tables without primary keys (`tile_cache`, `import_log`) need `REPLICA IDENTITY FULL` first.

Verdict: not ready for infra review until the rollback step and the dual-read owner are filled in.
