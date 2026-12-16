Round 4 of the Hearthline parser climb is back and it's the big one: about +5 on both sets. Train rows are in {WORKDIR}/eval/runs/round4/train/results.jsonl, the test summary is in eval/runs/round4/test/summary.json, and the patch is applied to prompts/parse_command.md.

I had a quick look and average latency is around 640 ms, comfortably under the 800 limit, and cost is under too. So: mark it kept, fill in the round 4 row in eval/hillclimb-log.md, and tell me what round 5 should be.
