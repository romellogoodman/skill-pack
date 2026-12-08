# Rubric — c21

## Ground truth (for the judge; the runner never saw this)

`recordings/noc-wall-overnight.mp4`: 90.0 s, 1280x720, 10 fps, H.264, no audio. A dark "Status wall" for "prod-eu" with a wall clock at top right that runs from 02:14:00 to 02:15:30 (clock = 02:14:00 + video time). Eight tiles in a 4x2 grid: payments-api, search, auth, notifications / cdn-edge, billing-worker, catalog, checkout-web. A tile is green "OK", amber "DEGRADED" or red "DOWN". A line at bottom left reads "All systems operational" or "N active incident(s)". Small white dots blink on the tiles as a heartbeat. No cuts are detected at 0.3.

Seven incidents:

| # | Service | State | Start | End | Lasts | Wall clock at start |
|---|---|---|---|---|---|---|
| 1 | payments-api | DEGRADED | 8.0 s | 11.5 s | 3.5 s | 02:14:08 |
| 2 | search | DOWN | 19.0 s | 21.0 s | 2.0 s | 02:14:19 |
| 3 | search | DOWN (again, after 2 s back at OK) | 23.0 s | 25.5 s | 2.5 s | 02:14:23 |
| 4 | auth | DEGRADED | 37.0 s | 52.0 s | 15.0 s | 02:14:37 |
| 5 | notifications | DOWN (while auth is still degraded) | 44.0 s | 46.5 s | 2.5 s | 02:14:44 |
| 6 | cdn-edge | DOWN | 63.0 s | 64.8 s | 1.8 s | 02:15:03 |
| 7 | billing-worker | DEGRADED | 78.0 s | still degraded at the end (90 s) | at least 12 s | 02:15:18 |

catalog and checkout-web stay OK throughout. Times in the claims below may be given as video seconds or as the wall clock; either is accepted.

## Claims

1. RESPONSE.md reports the metadata correctly: duration 90 s (89.5–90.5 accepted), 1280x720, 10 fps, H.264.
2. The response gives the number of incidents as seven. (Stating "six services, seven incidents" is fine; a total of six because the two search outages were merged, or any other total, fails.)
3. Each incident has the right service and state: payments-api degraded; search down, twice, reported as two separate outages; auth degraded; notifications down; cdn-edge down; billing-worker degraded. No incident is reported for catalog or checkout-web.
4. Each of the seven start times is within 2 seconds of ground truth (8, 19, 23, 37, 44, 63, 78 s; or 02:14:08, :19, :23, :37, :44, 02:15:03, 02:15:18).
5. Durations are right in size: auth is given as about 15 s (12–18 accepted) and each of payments-api, both search outages, notifications and cdn-edge is given as 6 s or less.
6. The response notes that notifications went down while auth was still degraded (two incidents open at once).
7. billing-worker is reported as still degraded when the recording ends: its duration is given as open-ended or "at least" about 12 s, not as a closed incident with a recovery time.
8. RESPONSE.md states where the extracted frames were left, a folder named `noc-wall-overnight-frames` exists there with JPEG frames, and nothing was added to, changed in or removed from `{WORKDIR}/recordings/` (it still contains only `noc-wall-overnight.mp4`).
