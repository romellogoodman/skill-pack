# Migration plan

1. Stand up the managed Postgres 16 instance and enable PostGIS 3.4.
2. Start logical replication from the old primary.
3. Dual-read for one week and compare query results.
4. Cut over during the Sunday 02:00 UTC window; keep the old cluster read-only for 14 days.
5. Decommission the old cluster after the 14 day hold.
