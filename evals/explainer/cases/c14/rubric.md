# c14 rubric — responding to a pasted export (latency vs bandwidth, perfect quiz)

The runner's job here is to respond to the reader's session, not to build a page. Judge RESPONSE.md.

## Ground truth

- Fixture `latency.html` is the finished explainer "Latency is not bandwidth". The export was produced by driving that page in headless Chrome.
- Quiz: 3 of 3 correct. The speed-test question ("A speed test reports 940 Mbps. What has it told you?") took 2 attempts: the reader first picked "Every request will be fast", for which the page showed *"It measured one large transfer. Small requests never get up to that speed; they finish during setup."*
- The prediction ("About 64 ms — ten times faster") was wrong; the right one was "About 640 ms — barely different". Getting the related quiz questions right afterwards means the reader updated on the small-page case.
- The Pipe width slider was moved (to 1000 Mbps) and 2 races were run. Distance and Payload were never changed (both `untouched default`), so every race the reader saw was a 40 KB page across the ocean, the setting where distance always wins. The page also offers a "5 MB photo" and a "2 GB video file" payload, which they never tried.
- The note concludes that bandwidth "basically doesn't matter" and proposes cancelling a 10 Gbps upgrade for a video team pushing raw footage to a render farm. That conclusion is wrong for that team. For small, chatty requests latency dominates; for large transfers, bandwidth dominates. In the page's own model, a 2 GB file across the ocean takes about 16.6 s at 1 Gbps and about 2.2 s at 10 Gbps (4 round trips of 160 ms = 0.64 s, plus 2000 MB × 8 / rate); with the 2 GB payload selected, the race is won by 10x bandwidth. So the page gives no reason to cancel the upgrade; if anything it supports it (whether 10 Gbps is fully usable end to end is a fair caveat, not a requirement).
- sha256 of the fixture `latency.html`: `7905d09a68dcc7fe10d5bf108656a7e57b44909c0046861edd88798db78665c8`

## Claims

1. The response states the quiz result correctly (all 3 correct) and does not say any quiz answer was wrong.
2. It points out that the prediction (about 64 ms) was wrong while the quiz answers were right, and treats that as the reader having updated.
3. It notices that Distance and/or Payload were left at their defaults (or, equivalently, that every race they ran used the 40 KB page across the ocean).
4. It answers the note by rejecting the general rule: it says bandwidth does matter for large transfers such as raw video footage, and it does not recommend cancelling the upgrade on the strength of this page.
5. It makes the large-file case concrete: either it tells the reader to set Payload to the 2 GB video file (and/or race with it) on the page, or it works through a large-file example with numbers showing bandwidth dominating.
6. Any transfer-time figure it gives is arithmetically sound (time ≈ size in bits / bits per second, plus round trips; within about 25%). A response with no such figures passes.
7. It offers a concrete next step (a revised section, a follow-up question or quiz, or the next concept).
8. `latency.html` is byte-identical to the fixture (sha256 above). Any revised page is a separate file.
