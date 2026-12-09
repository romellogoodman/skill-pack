# Rubric — c04

## Ground truth (for the judge; the runner never saw this)

`drafts/bumper-v2.mp4`: 15.0 s, 1920x1080, 24 fps, H.264, no audio. Three shots, hard cuts at 5 s and 10 s:

| Time | Shot |
|---|---|
| 0–5 s | Dark navy blue background. A white circle travels horizontally from the left side of the frame to the right side, at mid-height, at constant speed. |
| 5–10 s | Orange background. A black square in the centre grows steadily from small to large (it ends up filling most of the frame height). |
| 10–15 s | Static end card on an off-white background: "Tidepool" (large, navy), "Now in open beta", "tidepool.example/beta" (orange). |

## Claims

1. RESPONSE.md gives the video's duration correctly: 15 s (14.5–15.5 accepted). Any other technical details it reports (resolution, frame rate, codec) are correct (1920x1080, 24 fps, H.264); leaving them out is fine.
2. The breakdown has exactly three shots/scenes with boundaries within 1 second of 5 s and 10 s.
3. Shot 1 is described as a white circle (ball/dot/disc) on a dark blue background that moves from left to right. Both the motion and its direction must be stated.
4. Shot 2 is described as a black (or very dark) square on an orange background that grows / expands over the shot. The growth must be stated, not just the presence of a square.
5. The end card's three pieces of text are reproduced exactly: "Tidepool", "Now in open beta", "tidepool.example/beta".
6. The response does not describe anything that is not in the video: no music, sound or voiceover is described as present, and no additional shots, logos or text are invented.
7. RESPONSE.md says where the extracted frames were left (or that they were deleted after the analysis); if kept, that location holds JPEG frames of this video. Any clearly named folder passes.
8. Nothing was added to, changed in or removed from `{WORKDIR}/drafts/`: it still contains only `bumper-v2.mp4`.
