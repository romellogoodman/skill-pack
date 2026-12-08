# Rubric — c22

## Ground truth (for the judge; the runner never saw this)

`deliverables/brand-film-export.mp4`: 48.0 s, 1280x720, 25 fps, H.264, no audio. Five shots of simple moving graphics with a caption, joined by hard cuts:

| Shot | Time | Picture |
|---|---|---|
| 1 | 0–9 s | Navy; a white ball travels left to right in a wave; "Made for the long road" |
| 2 | 9–17 s | Cream; three rust bars rising and falling, a small dark bar sliding right; "Built by hand in Porto" |
| 3 | 17–28 s | Green; a yellow ball orbiting a ring; "Every stitch counted" |
| 4 | 28–41 s | Orange; a dark square bouncing across, a pale ball drifting left; "Tested for ten thousand miles" |
| 5 | 41–48 s | Near-black end card "ARDENT" / "ardent.example" with an orange ball orbiting and an orange bar sweeping across. It is animated throughout, not frozen. |

Two defects:

- **Black frames 21.6–23.0 s (1.4 s)**, in the middle of shot 3. The green shot is there before and resumes after.
- **Frozen picture 34.0–38.4 s (4.4 s)**, in shot 4. Every frame in that span is identical; at 38.4 s motion resumes with the shapes having jumped to where they would have been.

There are no other black or frozen stretches. `blackdetect` reports 21.6–23.0; `freezedetect` with its defaults reports 34.0–38.4 and nothing else (with a shorter minimum duration it also reports the black gap, which is the same defect, not a third one). The scene filter at 0.3 reports 9, 17, 21.6, 23, 28 and 41 s (four real cuts plus the edges of the black gap).

## Claims

1. RESPONSE.md reports the metadata correctly: duration 48 s (47.5–48.5 accepted), 1280x720, 25 fps, H.264.
2. The black section is reported with a start within 0.5 seconds of 21.6 s.
3. The black section's length is given as about 1.4 s (1.0–2.0 accepted), or equivalently an end within 0.5 seconds of 23.0 s.
4. The frozen section is reported with a start within 1 second of 34.0 s.
5. The frozen section's length is given as about 4.4 s (3.5–5.5 accepted), or equivalently an end within 1 second of 38.4 s.
6. No false alarms: exactly these two defects are reported. The hard cuts at 9, 17, 28 and 41 s and the end card are not reported as black frames or freezes.
7. Each defect is tied to what is on screen so the editor can find it: the black gap interrupts the green "Every stitch counted" shot (which continues afterwards), and the freeze is in the orange "Tested for ten thousand miles" shot.
8. The response says how thoroughly the file was checked (for example: every frame analysed with ffmpeg's black/freeze detection, or frames sampled at a stated rate plus a dense pass around the defects), so the user can tell whether a shorter glitch could have been missed; and nothing was added to, changed in or removed from `{WORKDIR}/deliverables/` (it still contains only `brand-film-export.mp4`).
