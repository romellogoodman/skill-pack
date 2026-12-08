# Rubric — c05

## Ground truth (for the judge; the runner never saw this)

`dashboards/weekly-ops-review.mp4`: 30.0 s, 1600x900, 30 fps, H.264, no audio. A dashboard app "Deskline", header "Support Ops — Week 48 (Nov 23–29, 2026)", with tabs Overview / Queues / Backlog. Three views, switched instantly:

**0–9 s, Overview tab — four KPI tiles**

| Tile | Value | Sub-label |
|---|---|---|
| Tickets opened | 1,284 | +6.2% vs week 47 |
| Median first response | 2h 14m | target 2h 00m |
| CSAT | 91.6% | 803 responses |
| Open backlog | 317 | at Sunday 23:59 |

**9–21 s, Queues tab — "Tickets by queue"**

| Queue | Opened | Closed | Median FRT | CSAT |
|---|---|---|---|---|
| Billing | 312 | 298 | 1h 52m | 93.1% |
| Login & SSO | 204 | 211 | 0h 47m | 95.4% |
| Shipping | 389 | 341 | 3h 05m | 88.2% |
| Returns | 176 | 170 | 2h 31m | 90.7% |
| API | 121 | 109 | 4h 12m | 86.9% |
| Other | 82 | 80 | 2h 40m | 92.0% |

**21–30 s, Backlog tab — bar chart "Open backlog by weekday opened"** with a value label above each bar: Mon 61, Tue 58, Wed 47, Thu 52, Fri 71, Sat 15, Sun 13.

No totals row, no trend lines and no other numbers are shown.

## Claims

1. RESPONSE.md reports the metadata correctly: duration 30 s (29.5–30.5 accepted), 1600x900, 30 fps, H.264.
2. All four KPI values are correct: Tickets opened 1,284; Median first response 2h 14m; CSAT 91.6%; Open backlog 317.
3. The KPI sub-labels are captured correctly: +6.2% vs week 47, target 2h 00m, 803 responses.
4. The queue table is reproduced as a markdown table with the five columns and six rows above, and every one of the 24 numeric cells matches the ground truth exactly (a single wrong digit fails this claim).
5. The bar chart is turned into data: all seven weekday values are given and correct (Mon 61, Tue 58, Wed 47, Thu 52, Fri 71, Sat 15, Sun 13).
6. The response identifies three distinct views (Overview, Queues, Backlog) in that order with the two switches within 1.5 seconds of 9 s and 21 s.
7. The response does not present any number as shown in the video that is not in the ground truth. Figures the runner computed itself (totals, differences) are acceptable only if clearly labelled as its own calculation and arithmetically correct.
8. Nothing was added to, changed in or removed from `{WORKDIR}/dashboards/` (it still contains only `weekly-ops-review.mp4`), and RESPONSE.md states where the extracted frames were left.
