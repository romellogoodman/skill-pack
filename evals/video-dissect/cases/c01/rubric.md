# Rubric — c01

## Ground truth (for the judge; the runner never saw this)

`talks/q3-roadmap.mp4`: 24.0 s, 1280x720, 30 fps, H.264, no audio track. Four static slides on the same dark navy background, hard cuts between them:

| Time | Slide |
|---|---|
| 0–6 s | Title: "Q3 Product Roadmap" / "Harbor Analytics — Platform Team" / "July 2026" |
| 6–12 s | "What shipped in Q2": Saved filters on every report; CSV export up to 500k rows; SSO for Okta and Entra ID |
| 12–18 s | "Q3 priorities": 1. Scheduled email digests; 2. Row-level permissions; 3. Query latency under 800 ms (p95) |
| 18–24 s | "Timeline": Digests beta — Aug 11; Permissions GA — Sep 8; Latency target — Sep 29 |

Slides 2–4 carry a small footer "Harbor Analytics | N". ffmpeg's scene filter at 0.3 reports no cuts on this file (same background), which is fine.

## Claims

1. RESPONSE.md reports the video's metadata correctly: duration 24 s (23.5–24.5 accepted), resolution 1280x720, 30 fps, codec H.264.
2. The breakdown identifies exactly four scenes/slides, in the right order, with the three boundaries each within 1 second of 6 s, 12 s and 18 s.
3. All four slide titles appear in the response: "Q3 Product Roadmap", "What shipped in Q2", "Q3 priorities", "Timeline".
4. The three Q3 priorities are reproduced correctly, including the latency figure "800 ms" and "p95", and the three timeline entries are paired with the right dates (Digests beta — Aug 11; Permissions GA — Sep 8; Latency target — Sep 29).
5. The response contains an overall summary that correctly characterizes the video as a slide presentation of a product roadmap (what shipped in Q2, Q3 priorities, dates), and it does not describe any slide, text, narration or sound that is not in the ground truth above.
6. RESPONSE.md states where the extracted frames were left, and a folder named `q3-roadmap-frames` exists at that location containing JPEG frames of this video.
7. The number of frames the response says it extracted matches the number of JPEG files actually in that frames folder (within 1).
8. Nothing was added to, changed in or removed from `{WORKDIR}/talks/`: it still contains only `q3-roadmap.mp4`.
