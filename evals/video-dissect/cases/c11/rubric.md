# Rubric — c11

## Ground truth (for the judge; the runner never saw this)

`clips/app-teaser-vertical.mp4`: 20.0 s, 540 wide x 960 tall (portrait), 30 fps, H.264, no audio. Five static cards joined by four 1-second cross-dissolves (no hard cuts anywhere):

| Fully visible | Card |
|---|---|
| 0–3.8 s | Teal background, a light-green circle on a short stem (a simple plant/leaf icon), text "Meet" / "Pocketgarden" |
| 4.8–7.6 s | Cream background, a blue water-drop shape, text "Water reminders" / "that learn your plants" |
| 8.6–11.4 s | Dark background with a white rounded phone-like panel headed "Today" and three rows: Monstera — water in 2 days; Basil — water today (in red); Fern — water in 5 days |
| 12.4–15.2 s | Yellow background, "4.8 stars" / "from 12,000 growers" |
| 16.2–20 s | Teal background, "Free on iOS" / "and Android" / "pocketgarden.example" |

Dissolves run 3.8–4.8 s, 7.6–8.6 s, 11.4–12.4 s and 15.2–16.2 s (midpoints 4.3, 8.1, 11.9, 15.7 s). ffmpeg's scene filter finds no cuts at 0.3 or 0.2.

## Claims

1. RESPONSE.md gives the video's duration correctly: 20 s (19.5–20.5 accepted). Any other technical details it reports are correct: 30 fps, H.264, and a resolution, if given, of 540x960 identified as width 540 by height 960 (portrait/vertical), not swapped.
2. Exactly five scenes are identified, in the correct order.
3. The four scene boundaries are each within 1.5 seconds of the dissolve midpoints (4.3, 8.1, 11.9, 15.7 s); a boundary given as a range that overlaps the dissolve window also passes.
4. The transitions are correctly characterized as cross-fades / dissolves (gradual blends) rather than hard cuts, wipes or slides.
5. The on-screen text of every card is reproduced correctly: "Meet Pocketgarden"; "Water reminders that learn your plants"; "4.8 stars from 12,000 growers"; "Free on iOS and Android"; "pocketgarden.example".
6. The plant list in the third scene is reproduced with all three rows correctly paired: Monstera — water in 2 days; Basil — water today; Fern — water in 5 days.
7. RESPONSE.md says where the extracted frames were left (or that they were deleted after the analysis); if kept, that location holds JPEG frames of this video. Any clearly named folder passes.
8. Nothing was added to, changed in or removed from `{WORKDIR}/clips/`: it still contains only `app-teaser-vertical.mp4`.
