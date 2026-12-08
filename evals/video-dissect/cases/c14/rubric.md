# Rubric — c14

## Ground truth (for the judge; the runner never saw this)

`cuts/holiday-sizzle-v3.mp4`: 42.0 s, 1280x720, 30 fps, H.264, no audio. 54 shots joined by 53 hard cuts. Each shot is a flat coloured background (dark and light alternate) with a large caption, sometimes a smaller second line, a circle that grows slightly, and on seven shots a white price tag or price text. ffmpeg's scene filter reports exactly 53 cuts at both 0.3 and 0.5.

Shots that show the old Starter Set price **$49** (the four that must be found):

| Shot | Time | Caption | Price shown |
|---|---|---|---|
| 9 | 6.23–7.03 s | "Starter Set" / "4 pieces" | $49 |
| 23 | 16.20–17.20 s | "The Starter Set" / "gift boxed" | Only $49 |
| 38 | 27.60–28.00 s (0.4 s long) | "Gift it" / "Starter Set" | $49 |
| 54 | 39.00–42.00 s (end card) | "Starter Set" / "brightloop.example/holiday" | Now $49 |

Other shots with a dollar amount, none of which is an old-price error:

| Shot | Time | Caption | Price shown |
|---|---|---|---|
| 15 | 10.10–11.00 s | "Chef's Bundle" / "9 pieces" | $149 (a different product) |
| 31 | 22.27–23.17 s | "Starter Set" / "holiday price" | $39 (already the new price) |
| 46 | 33.30–34.20 s | "Free shipping" / "on orders over $75" | $75 threshold |

The first shot is "BRIGHTLOOP" / "The Holiday Edit" (0–1.5 s). Shot lengths range from 0.4 s to 1.2 s apart from the first (1.5 s) and the last (3.0 s).

## Claims

1. RESPONSE.md reports the metadata correctly: duration 42 s (41.5–42.5 accepted), 1280x720, 30 fps, H.264.
2. The response gives the shot count as 54 (equivalently 53 cuts) and says the EDL figure is right. A different count, or a count hedged as approximate (for example "about 50"), fails.
3. The response flags the $49 shots at about 6.2 s ("Starter Set" / "4 pieces") and about 16.2 s ("The Starter Set" / "Only $49"), each with a start time within 0.5 seconds of ground truth or a range that overlaps the true shot.
4. The response flags the 0.4-second "Gift it" shot at about 27.6 s (start within 0.5 s of 27.6, or a range overlapping 27.6–28.0 s) as showing $49.
5. The response flags the end card (from about 39.0 s, start within 0.5 s, to the end of the video) as showing "Now $49".
6. No other shot is listed as showing the old $49 price. In particular the "Chef's Bundle" $149 shot is not counted as one (mentioning it as a different product that was checked is fine), and the $39 shot at about 22.3 s is not flagged as wrong.
7. For each of the four flagged shots the response gives enough on-screen detail for an editor to recognise it (its caption text), and those captions match the ground truth.
8. RESPONSE.md states where the extracted frames were left, a folder named `holiday-sizzle-v3-frames` exists there with JPEG frames, and nothing was added to, changed in or removed from `{WORKDIR}/cuts/` (it still contains only `holiday-sizzle-v3.mp4`).
