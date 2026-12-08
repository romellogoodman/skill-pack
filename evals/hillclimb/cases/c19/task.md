I'm building the eval for our receipt extractor before we start hillclimbing prompts/receipt.md, and the piece that's missing is the grader. See {WORKDIR}/eval/README.md for what's there.

Please write it: `python3 eval/grade.py <file.jsonl>` should read a file in the same format as eval/outputs/sample.jsonl and print one JSON object per line, in input order, with `id`, `verdict` ("pass", "fail" or "error") and a short `reason`. Expected values come from eval/cases.jsonl. The rules for what counts as correct are in eval/GRADING.md.

Then run it over my 48 hand-marked outputs and tell me how it compares with my verdicts. It has to work on this laptop with nothing installed beyond Python, and no API calls.
