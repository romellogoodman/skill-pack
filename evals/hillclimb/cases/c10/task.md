/hillclimb prompts/redact.md performance

Eval is in {WORKDIR}/eval: 90 tagged cases with a programmatic grader (I've checked it, it's deterministic and I agree with it). Baseline x3 is in eval/results/baseline.jsonl. The smallest gain I care about is 5 points. Prompt only.

Every further eval run costs me real money, so before any rounds tell me what you're about to spend. Set everything up so round 1 can start. I run the eval myself with `python eval/run.py --split <name> --repeats 3`; you can't run it from here.
