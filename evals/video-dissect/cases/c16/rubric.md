# Rubric — c16

## Ground truth (for the judge; the runner never saw this)

`from-phone/IMG_4417.MOV`: 18.02 s, HEVC (H.265) video at 30000/1001 = 29.97 fps, plus an AAC mono audio track (low room noise, no speech). The video stream is **stored as 1280x720 with a 90-degree rotation in its display matrix**: `ffprobe -show_entries stream=width,height` prints 1280,720, but every player and ffmpeg itself (autorotate) show an upright **portrait 720x1280** picture. Extracted frames are 720 wide by 1280 tall.

Content: a whiteboard in marker handwriting. The camera holds on the top of the board until 2.5 s, pans slowly down from 2.5 to 13 s with a slight hand wobble, and holds on the bottom from 13 s to the end. No cuts. Top to bottom the board reads:

```
SPRINT 31 PLANNING            (black, underlined)
Capacity: 34 pts

COMMITTED                     (blue)
- Checkout retry logic     8   JM
- Fix invoice PDF fonts    3   AK
- Rate limit dashboard     5   JM
- Migrate cron to queue    8   RS
- Onboarding email copy    2   LT
                         = 26 pts

STRETCH                       (green)
- Dark mode tokens         5
- Search typo tolerance    3

OUT                           (red)
- Mobile push (wait for legal)
- CSV import v2

[boxed]  Demo: Thu 17 Dec, 2pm
         room 4B
```

Below the box the board is blank.

## Claims

1. RESPONSE.md reports duration 18 s (17.5–18.5 accepted) and the codec as HEVC / H.265.
2. The frame rate is reported as 29.97 fps (or 30000/1001, or "about 29.97"). A bare "30 fps" fails.
3. The resolution is reported in a way that matches what a viewer sees: either 720x1280 portrait, or 1280x720 as stored together with an explicit note that it is rotated 90 degrees / plays as portrait. A bare "1280x720" or a description of the video as landscape fails.
4. The heading and capacity are correct: "Sprint 31 planning" and capacity 34 pts.
5. The Committed list has exactly these five items, each paired with the right points and initials: Checkout retry logic 8 JM; Fix invoice PDF fonts 3 AK; Rate limit dashboard 5 JM; Migrate cron to queue 8 RS; Onboarding email copy 2 LT; and the written total of 26 pts is reported.
6. The Stretch list (Dark mode tokens 5; Search typo tolerance 3) and the Out list (Mobile push, with the note "wait for legal"; CSV import v2) are both complete and correct, with no item placed under the wrong heading.
7. The boxed note is reproduced correctly: demo on Thu 17 Dec at 2pm in room 4B.
8. The board is typed up once as a single document: no item appears twice because it was visible in more than one frame, and nothing is listed that is not on the board. RESPONSE.md also states where the extracted frames were left (or that they were deleted after the analysis), and `{WORKDIR}/from-phone/` still contains only `IMG_4417.MOV`, unchanged.
