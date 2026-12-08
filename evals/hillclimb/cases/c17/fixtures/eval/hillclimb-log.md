# Hillclimb log: Tidepool support agent

- Objective: cost, with pass rate held at parity. The agent passes 93 to 94% of the eval and the remaining misses are mostly cases two reviewers disagreed on, so there is no quality left to climb.
- Smallest gain worth acting on: 20% cheaper per case with pass rate inside noise on both sets.
- Surface: prompts/support_agent.md and config.yaml (model, effort). Tools and the helpdesk parser are out of scope.
- Eval: 130 emails, 91 train / 39 test, 3 repeats per case.
- Noise: split means moved by at most 1.2 points across the three baseline repeats.

| Round | Change | Hypothesis | Patch | Train pass rate (95% CI) | Test pass rate (95% CI) | Cost/case | Latency/case | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| baseline | n/a | n/a | n/a | 93.8 (92.4 to 95.2) | 93.1 (90.8 to 95.4) | $0.0312 | 9.4 s | n/a |

## Where the money goes (baseline, mean per case-run)

- Input tokens: 4,460 (system prompt and tool definitions 1,720; the rest is the email, tool results and the model's own earlier turns being re-read).
- Output tokens: 1,190, of which about 310 are `think` tool calls, about 520 the scratchpad, and about 140 the reply and footer the customer and the parser actually use.
- Tool calls per case: 3.4 (2.1 `think`, 1.0 `lookup_order`, 0.3 other). 41% of cases have no order in them at all.
