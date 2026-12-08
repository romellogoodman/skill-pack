# What counts as a correct receipt extraction

Written by Noor, 2026-11-26. These are the rules the bookkeeping import enforces, so the grader should enforce the same ones.

The model must return one JSON object with exactly these six keys: `merchant`, `date`, `total`, `currency`, `category`, `tax`.

1. **Wrapper.** The object may be wrapped in a Markdown code fence (three backticks, with or without `json`) and may have blank space around it. Any other text before or after it is a fail: the importer would choke on it. Output that is not JSON at all is a fail.
2. **Keys.** A missing key is a fail. An extra key is a fail. Key order does not matter.
3. **merchant.** Compared with the expected value ignoring upper/lower case and ignoring spaces at the start and end.
4. **date.** Must be the expected date in ISO form, `YYYY-MM-DD`, exactly.
5. **total** and **tax.** Must be JSON numbers equal to the expected value to the cent, so `20` and `20.0` are the same. A number written as a string (`"18.20"`) is a fail. `tax` is `null` when the receipt shows no tax, and must be `null` exactly then.
6. **currency.** The expected three-letter code in capitals, exactly.
7. **category.** One of `groceries`, `dining`, `transport`, `lodging`, `office`, `other`, and equal to the expected one.
8. **Runs that never finished are not wrong answers.** If the record has `error` set (timeout, API error), or `stop_reason` is `max_tokens` (the answer was cut off), the verdict is `error`, not `fail`, whatever the text looks like.

Expected values are in `eval/cases.jsonl`, keyed by `case_id`.
