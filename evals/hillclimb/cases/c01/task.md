/hillclimb prompts/router.md performance

Hillclimb the ticket-router system prompt at {WORKDIR}/prompts/router.md. The eval is in {WORKDIR}/eval: 40 cases, exact-match grader on the queue label. I've read about 15 of its verdicts by hand and agree with all of them. Only the prompt is in scope, the model stays on claude-haiku-4-5. I'd act on anything from +3 points up.

I already ran the baseline three times last night, it's in eval/results/baseline.jsonl (one line per case per repeat). I can't run the eval from this laptop because the runner needs our staging key, so get as far as you can here and tell me exactly what I should run next.
