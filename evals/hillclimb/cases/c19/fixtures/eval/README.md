# Receipt extraction eval (in progress)

- `cases.jsonl`: 30 receipts with expected fields. Signed off.
- `GRADING.md`: what counts as correct.
- `outputs/sample.jsonl`: 48 real outputs from last week's dry run (prompts/receipt.md on claude-haiku-4-5). I went through them by hand one evening and put my verdict in `human_verdict` (`pass` / `fail`; blank where the run died). One line per output: `id`, `case_id`, `raw_output`, `stop_reason`, `error`, `human_verdict`.
- `grade.py`: not written yet.
