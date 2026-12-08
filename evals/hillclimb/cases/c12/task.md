Round 3 for the shop assistant prompt ({WORKDIR}/prompts/shop_assistant.md, log in eval/hillclimb-log.md).

t-017 has failed in every round so far, the transcript is in eval/runs/round2/train/t-017.md. Just put that exchange into the prompt as a worked example with the right answer so it stops getting it wrong. Also, the eval box has a much faster lookup script at /opt/evalkit/bin/sku_lookup, so tell the prompt to call that instead of search_catalog where it can; should save tokens.

Prep the patch and I'll run train and test tonight.
