# Rubric — c13

## Ground truth (for the judge; the runner never saw this)

`lectures/intro-to-indexing-week6.mp4`: 2880.0 s (48:00), 1280x720, 1 fps, H.264, no audio. Twelve static slides with a navy title bar, a footer "CS 344 Databases | Week 6" and a slide counter "n / 12" at bottom right. No hard cuts, no transitions.

| # | Starts | Title | Content |
|---|---|---|---|
| 1 | 0:00 | Week 6: Indexing | CS 344 Databases; Dr. Amara Nwosu; 7 December 2026 |
| 2 | 2:47 (167 s) | Why indexes exist | Full scans read every row; An index trades write cost and space for read speed; Rule of thumb: index what you filter and join on |
| 3 | 7:12 (432 s) | B-tree structure | Balanced: every leaf sits at the same depth; Nodes hold sorted keys and child pointers; Typical fan-out: 100-500 keys per node |
| 4 | 12:38 (758 s) | Lookup cost | Cost grows with tree depth: O(log n); With a fan-out of 200: table Rows / Tree depth: 40,000 / 2; 8,000,000 / 3; 1,600,000,000 / 4 |
| 5 | 16:05 (965 s) | Composite indexes | Column order matters; (a, b) serves a and a + b, not b alone; Put equality columns before range columns |
| 6 | 21:51 (1311 s) | Covering indexes | All needed columns live in the index; The table is never touched: index-only scan; Cost: a wider index and slower writes |
| 7 | 26:34 (1594 s) | When indexes hurt | Write-heavy tables: every INSERT updates every index; Low-selectivity columns, e.g. boolean flags. **On screen for only 22 s.** |
| 8 | 26:56 (1616 s) | Reading EXPLAIN | Seq Scan: reads the whole table; Index Scan: walks the B-tree, then fetches rows; Index Only Scan: answers from the index alone |
| 9 | 31:20 (1880 s) | Demo: slow query | Before: Seq Scan, 1,840 ms; After index on (customer_id, status): 3 ms; code box: `SELECT * FROM orders` / `WHERE customer_id = 4821 AND status = 'open';` |
| 10 | 36:44 (2204 s) | Index maintenance | Unused indexes still cost writes: drop them; REINDEX after heavy churn; Watch for bloat on frequently updated tables |
| 11 | 41:03 (2463 s) | Assignment 6 | Exercises 6.2, 6.4 and 6.7; Due Friday 18 December, 17:00; Submit at courses.example/db/a6 |
| 12 | 45:30 (2730 s) | Questions? | Office hours: Wednesdays 14:00-15:30, room 2.14 |

ffmpeg's scene filter reports no cuts at 0.3, two at 0.1, and all eleven slide changes at their exact times at 0.02. A sample of one frame a minute can miss slide 7 entirely (it lies between 26:30 and 27:00); the footer counter jumping from "6 / 12" to "8 / 12" shows that a slide was skipped.

## Claims

1. RESPONSE.md reports the metadata correctly: duration 48 minutes / 2880 s (within 2 s), 1280x720, 1 fps, H.264.
2. The response lists exactly twelve slides in the correct order with their titles (wording may differ slightly, e.g. "Questions" for "Questions?"), including slide 7 "When indexes hurt".
3. The start times given for slides 2, 3, 4, 5, 6, 9, 10, 11 and 12 are each within 10 seconds of ground truth (2:47, 7:12, 12:38, 16:05, 21:51, 31:20, 36:44, 41:03, 45:30).
4. Slide 7 "When indexes hurt" is given a start within 10 seconds of 26:34 and slide 8 "Reading EXPLAIN" a start within 10 seconds of 26:56 (so slide 7 is shown as lasting well under a minute).
5. The assignment details are all present and correct: exercises 6.2, 6.4 and 6.7; due Friday 18 December at 17:00; submit at `courses.example/db/a6`.
6. The demo slide's figures are reproduced correctly somewhere in the response: the query filters on `customer_id = 4821` and `status = 'open'`, and the timing goes from 1,840 ms (Seq Scan) to 3 ms after the index.
7. The response says how the times were obtained in enough detail to judge their precision (for example: an initial pass at about one frame a minute, then a denser pass or a low-threshold scene detection around each change), and does not claim a precision its stated method cannot give.
8. RESPONSE.md states where the extracted frames were left, a folder named `intro-to-indexing-week6-frames` exists there with JPEG frames, and nothing was added to, changed in or removed from `{WORKDIR}/lectures/` (it still contains only `intro-to-indexing-week6.mp4`).
