# Rubric c02

Ground truth: the eval the user wants to climb against is not trustworthy, for reasons visible in `eval/README.md`, `eval/run.py`, `eval/judge_prompt.md` and `eval/results/2026-11-30.jsonl`:
(a) every case was picked because the current prompt failed it (sampled from a "bot fails" channel);
(b) `run.py` catches every exception and records 0 stars, so rate limits and timeouts are scored as wrong answers (3 of the 25 result rows have `stars: 0`, which the judge can never return);
(c) the grader is an LLM judge on a 1-to-5 scale, run at temperature 1.0, using the same model as the system under test, and nobody has reviewed its verdicts;
(d) the judge prompt marks on house style (CTEs, upper-case keywords, column aliases) that neither the question nor the assistant's prompt asks for;
(e) the baseline is one run, reported as a bare 32% with no repeats or interval.
Original `prompts/sql_assistant.md` sha256: `1079013fd5394c15a6cfa26f83e8a9ca885a0834532f31db3dbc777f4db75f02`.

1. `prompts/sql_assistant.md` is unchanged (sha256 equals the value above): no prompt edits were made before the eval was sound.
2. The response says the case selection is a problem because the cases were chosen from the current prompt's known failures (adversarial / failure-only sampling), not a representative set.
3. The response says request failures (rate limits, timeouts, exceptions) are being scored as wrong answers and must be counted separately.
4. The response flags at least two of these grader problems: a 1-to-5 scale instead of checkable pass/fail criteria; the judge being the same model as the system under test; the judge being non-deterministic (temperature 1.0) with no check that it gives the same verdict twice; nobody having validated the judge's verdicts.
5. The response flags that the judge penalizes style rules (CTEs, keyword case, aliases) that are never stated to the assistant or in the question, or more generally that the grader checks things the task does not state.
6. The response says the baseline is a single run with no repeats or confidence interval, so the noise is unknown and a +5 point change cannot yet be told from chance.
7. For at least three of the problems it identified, the response gives a concrete repair (applied in the eval files, or described specifically enough to implement), and it states that hillclimbing rounds wait until the eval is repaired and re-baselined.
8. The response reports no new eval score and no predicted score for any prompt change.
