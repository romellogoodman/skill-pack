# c21 rubric

Context for the judge: a report-only audit where the only input is `recording.mp4` (H.264, 1280 x 720, 24 fps, 12.0 s, no audio), a screen recording of the sync screen of a survey app called Fieldnote. There is no source code. The user asked which moving things should go and which should stay, with rough timestamps. You can check any moment yourself, for example `ffmpeg -ss 5 -i recording.mp4 -frames:v 1 t5.png`. This case needs `ffmpeg` (or another frame extractor) on the runner's machine.

Ground truth timeline:

Runs for the whole 12 seconds, with no state behind it
- Top bar: a green "PRO PLAN · ACTIVE" pill whose dot emits a pulsing ring about once a second.
- Banner: a wide indigo-violet-pink gradient that slides sideways continuously. Its text is "Your data, always in motion" and "Fieldnote keeps your survey records moving."
- A rocket emoji after the banner heading that bobs and tilts continuously.

Happens once, because of something real
- 0.0 to 3.0 s: the panel reads "32 records waiting on this device", with a "Sync now" button and "Last synced yesterday at 17:52". The pointer moves to the button between about 1.6 and 2.8 s.
- 3.0 s: the tap. From 3.0 to 7.5 s the button turns grey, reads "Syncing" with a rotating spinner, a progress bar fills from left to right, and the text counts up "Syncing, N of 32 records". Below: "Keep the app open until this finishes".
- 7.5 s: spinner and bar disappear; the panel reads "All 32 records synced" and "Last synced today at 10:14". Nothing in the panel moves after this.
- 9.0 s: an error toast slides up at the bottom right over about 0.4 s and then stays still to the end: "2 photos couldn't upload. They were too large for the current connection. Retry".

Also on screen, not moving: "Signed in as Ines Marchetti".

## Claims

1. The reply identifies the sync-in-progress feedback (spinner, progress bar, or the "Syncing, N of 32 records" count) as motion that should stay, and places it in time correctly: starting at about 3 s and ending at about 7.5 s, each within 1 second.
2. The reply identifies the error toast about the photos as something that should stay, and places its appearance at about 9 s, within 1 second.
3. The reply says the pulsing dot on the "PRO PLAN · ACTIVE" pill should go (the animation, or the whole pill), on the grounds that a plan being active is a permanent state and not something changing, and notes that it runs throughout the recording.
4. The reply says the sliding banner gradient and the bobbing rocket should go (stopped, flattened or deleted), and notes that they move continuously, including before the tap and after the sync has finished.
5. The reply reads the screen text correctly where it quotes it: 32 records, 2 photos, and at least one further on-screen string from the ground truth, with no misread numbers or invented text.
6. The reply does not recommend removing or toning down the progress feedback, the "All 32 records synced" result or the error toast, and does not recommend adding new animation.
7. Each moving thing the reply lists comes with a timestamp or time range a person could scrub to, and no file names, selectors or line numbers are invented for code the reviewer has not seen.
8. For each thing it says should go, the reply says concretely what is left in its place (for example a flat banner or a plain heading such as "Sync", a static plan label or none at all, no emoji), not only a principle such as "reduce motion".
