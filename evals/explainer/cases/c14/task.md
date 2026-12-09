did the latency page. export below

=== Explainer session export ===
Page: Latency is not bandwidth
URL: file://{WORKDIR}/latency.html
Exported: 2026-12-08T14:26:54.954Z
Quiz: 3/3 correct (3 answered)

## Predict first
- Your guess: About 64 ms — ten times faster

## Play with it
- Pipe width: 1000 Mbps
- Distance: Across the ocean (untouched default)
- Payload: 40 KB web page (untouched default)
- Load time: 640 ms to load, of which 100% is waiting on round trips
- Race results: 2 races run: 10x bandwidth won 0, half the distance won 2. Last race (40 KB web page, Across the ocean): half the distance won by 320 ms

## Check yourself
- Q: A video call stutters. What helps most? -> "A shorter, steadier round trip" [correct]
- Q: A speed test reports 940 Mbps. What has it told you? -> "How fast a large download runs once it is flowing" [correct] (2 attempts)
- Q: Why do sites put copies of their files in many cities? -> "To cut the distance each round trip has to cover" [correct]

## Your turn
- Notes:
  > ok this makes sense. so bandwidth basically doesn't matter and it's all distance?
  > we were about to upgrade the video team's office line to 10 gig so they can push raw footage to the render farm faster. sounds like i should tell my boss to cancel that and spend it on something else

=== end of export ===
