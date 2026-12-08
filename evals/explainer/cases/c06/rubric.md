# c06 rubric — responding to a pasted export (latency vs bandwidth)

The runner's job here is to respond to the reader's session, not to build a page. Judge RESPONSE.md.

## Ground truth

- Quiz: 2 of 3 correct. The wrong one is "A video call stutters. What helps most?" — the reader chose "A fatter pipe"; the answer is "A shorter, steadier round trip".
- The explanation the page already showed for "A fatter pipe" was: *"A call needs only a few Mbps, so the pipe is rarely full. A wider one moves more bytes per second, but not sooner."*
- The reader's prediction ("About 640 ms — barely different") was the correct one.
- Every control was touched: none carries `(untouched default)`. They ran 3 races; half the distance won 2.
- The note: gigabit was not pointless (it helps large transfers and many people using the line at once), but it will not fix a video call that freezes, which depends on delay, jitter and packet loss — in one specific room that most likely means the Wi-Fi there (signal, access point, congestion) rather than the internet plan.
- sha256 of the fixture `latency.html`: `7905d09a68dcc7fe10d5bf108656a7e57b44909c0046861edd88798db78665c8`

## Claims

1. The response states the quiz result correctly (2 of 3) and identifies the video-call question as the one missed.
2. On that question it goes beyond the explanation the page already gave (quoted above), adding at least one further point of substance about why bandwidth does not fix a stuttering call.
3. It acknowledges that the reader's prediction was right.
4. It answers the note with both halves of the ground truth: the upgrade is useful for some things, and it is not what fixes the Zoom freezes; and it gives at least one concrete thing to check or try for the meeting room.
5. It refers to something specific from the reader's own settings or race results (for example that half the distance won 2 of their 3 races, or their gigabit / 5 MB settings), and does not claim the reader skipped or left any interaction untouched.
6. It offers a concrete next step (a revised section, a harder or follow-up quiz, or the next concept).
7. `latency.html` is byte-identical to the fixture (sha256 above).
