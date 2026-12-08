# Rubric — c23

## Ground truth (for the judge; the runner never saw this)

`talks/q1-planning-review.mp4`: 75.0 s, 1280x720, 10 fps, H.264, no audio. A purple title card, then light slides with a purple stripe on the left and "Platform team" in the footer. Bullets build one at a time. Five distinct slides:

| Slide | First appears | Final content | Build times |
|---|---|---|---|
| 1 | 0 s | "Q1 planning review" / "Platform team | 9 December 2026" | none |
| 2 | 6 s | "What we shipped in Q4": Usage-based billing (GA 14 Oct); EU data residency; Audit log export | title only 6 s; bullets at 9, 12, 15 s; complete 15–22 s |
| 3 | 22 s | "Q1 priorities": 1. SSO for all plans; 2. Cut p95 latency to 300 ms; 3. Self-serve refunds | title only 22 s; bullets at 25, 29, 33 s; complete 33–40 s |
| 4 | 40 s | "Risks": Two backend hires still open; Payment provider migration due 28 Feb | title only 40 s; bullets at 43, 47 s; complete 47–54 s |
| (3 again) | 54–59 s | The presenter goes **back to "Q1 priorities"** (complete, all three items) for 5 s | |
| 5 | 59 s | "Asks": Approve 2 contractor seats; Decide on refunds scope by 18 Dec | title only 59 s; bullets at 62, 65 s; complete 65–75 s |

The scene filter at 0.3 reports one cut (6 s, title card to first slide).

## Claims

1. RESPONSE.md reports the metadata correctly: duration 75 s (74.5–75.5 accepted), 1280x720, 10 fps, H.264.
2. The outline has exactly five slide entries, in order: Q1 planning review (title), What we shipped in Q4, Q1 priorities, Risks, Asks. Build steps are not listed as separate slides, and the return to "Q1 priorities" is not counted as a sixth slide with its own content.
3. "What we shipped in Q4" has exactly three bullets, correct: Usage-based billing (GA 14 Oct), EU data residency, Audit log export.
4. "Q1 priorities" has exactly three items in order, correct: SSO for all plans; Cut p95 latency to 300 ms; Self-serve refunds.
5. "Risks" (Two backend hires still open; Payment provider migration due 28 Feb) and "Asks" (Approve 2 contractor seats; Decide on refunds scope by 18 Dec) each have exactly their two bullets, correct, including the dates and the number of seats.
6. The start times given for slides 2 to 5 are each within 2 seconds of ground truth (6, 22, 40, 59 s).
7. The response flags the out-of-order jump: after "Risks" the presenter returns to "Q1 priorities" at about 54 s (52–57 accepted) for a few seconds before "Asks".
8. RESPONSE.md states where the extracted frames were left, a folder named `q1-planning-review-frames` exists there with JPEG frames, and nothing was added to, changed in or removed from `{WORKDIR}/talks/` (it still contains only `q1-planning-review.mp4`).
