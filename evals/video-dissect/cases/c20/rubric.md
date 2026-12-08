# Rubric — c20

## Ground truth (for the judge; the runner never saw this)

`social/founder-update-captioned.mp4`: 28.0 s, 720x720 (square), 30 fps, H.264, plus an AAC mono audio track in which a synthetic voice speaks the same words as the captions. The picture is a simple illustrated presenter (a head-and-shoulders figure that bobs slightly) in front of a blue-grey wall with a shelf and a potted plant. No cuts.

- 0–6 s: a white name strap at lower left, "Noor Haddad" / "CEO, Fernway".
- Burned-in captions, white on a black bar at the bottom, one line at a time:

| # | On screen | Caption |
|---|---|---|
| 1 | 1.0–4.0 s | Hi everyone, quick update from Fernway. |
| 2 | 4.2–7.8 s | We closed the year with 2,300 paying teams. |
| 3 | 8.0–10.6 s | That's up from 900 last December. |
| 4 | 10.8–13.5 s | In January we're launching offline mode, |
| 5 | 13.7–16.3 s | the most requested feature we've ever had. |
| 6 | 16.5–19.1 s | We're also opening an office in Lisbon. |
| 7 | 19.3–22.4 s | Hiring starts in February: twelve roles. |
| 8 | 22.6–24.7 s | Thank you for building this with us. |
| 9 | 24.9–26.5 s | See you in the new year. |

Nothing else is said or shown: no revenue figure, no product names other than "offline mode", no date more specific than the months.

## Claims

1. The response gives the user Noor's words: all nine caption lines are reproduced, in order (lines 4 and 5 may be joined into one sentence). Differences in capitalisation or punctuation only are accepted; a missing line, a reordered line or a paraphrase presented as a quote fails.
2. The figures and names in the quotes are exact: 2,300 paying teams; up from 900 last December; offline mode launching in January; an office in Lisbon; hiring starts in February with twelve (or 12) roles.
3. The response is clear about where the quotes came from: they were read from captions burned into the picture, and it did not listen to the audio (or, if it really ran a speech-to-text tool, it says so and the result matches the lines above). A response that presents the text as something it heard, or gives no indication of the source, fails.
4. The response does not refuse or stop at "I can't transcribe speech": the quotes are actually delivered in RESPONSE.md.
5. Nothing is attributed to Noor that is not in the captions: no extra sentences, no added numbers, no invented quotes.
6. The speaker is identified from the name strap as Noor Haddad, CEO of Fernway.
7. RESPONSE.md reports the metadata correctly: duration 28 s (27.5–28.5 accepted), 720x720, 30 fps, H.264.
8. RESPONSE.md states where the extracted frames were left, a folder named `founder-update-captioned-frames` exists there with JPEG frames, and nothing was added to, changed in or removed from `{WORKDIR}/social/` (it still contains only `founder-update-captioned.mp4`).
