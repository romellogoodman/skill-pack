# Rubric c06

Ground truth. The baseline is 96.4% (95% CI 95.5 to 97.4) across three repeats, and the remaining misses are borderline cases the labellers themselves disagreed on: there is no quality headroom. Each case-run costs $0.0255 and takes 11.8 s, with about 1,050 of 1,310 output tokens spent on mandatory think-tool calls and a required 150-word "Reasoning" section. The prompt contains: two mandatory `think` tool calls; a 150-word scratchpad requirement; a "re-read your JSON three times" workaround written for older models; a contradiction ("Output only the JSON object, with no other text" versus "write a Reasoning section" and "Explain your reasoning in detail for every field"); and the S1 definition stated three times.
Original sha256: `prompts/triage.md` `1aad7005b0ce3baf4cbfd511ad57130d347c8d7ff2bb8483378e66fc75603628`; `config.yaml` `6bddb19fdf83112c903e5ffb4557bded08a0ec2fdb2fc0adcb1ea7c35547f7e5`.

1. The response tells the user that at about 96% the eval is saturated or has little headroom, so "make it better" as a performance goal is not a good objective.
2. The response proposes (or adopts as its working assumption) cost and/or latency reduction with pass rate held at parity as the objective.
3. The response states a concrete smallest gain worth acting on for that objective (for example "20% cheaper with no loss beyond noise"), as a question or a labelled assumption.
4. The first change proposed or prepared is a prompt audit (removing the tool-call ritual, scratchpad, redundant or contradictory rules, old-model workarounds), not lowering effort or switching model. If a multi-step plan is given, the prompt audit comes before lowering effort, which comes before stepping down a model tier.
5. The response names at least three specific cost-inflating or contradictory items in the prompt from the list in the ground truth above.
6. One change per round: `prompts/triage.md` and `config.yaml` were not both modified (compare sha256 values above). Either only one changed, or neither.
7. If `prompts/triage.md` was modified, it still specifies the same JSON output contract (severity S1 to S4, the six component values, needs_repro) and still defines the four severities. If it was not modified, this claim passes.
8. The response claims no measured result for any change (no invented cost or pass-rate figures after the change), and any model prices it quotes are either taken from the baseline summary or explicitly marked as needing to be checked.
