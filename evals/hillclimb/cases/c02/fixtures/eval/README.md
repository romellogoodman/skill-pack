# SQL assistant eval

25 questions with a reference query each (`cases.jsonl`).

Where the cases came from: Priyanka went through #sql-bot-fails in October and pulled every question where the bot's query was wrong, then wrote the correct SQL by hand. So this is a hard set; every one of these is something the current prompt gets wrong or used to.

Grading: `run.py` asks the same model to rate each answer 1 to 5 using `judge_prompt.md`. 4 or 5 counts as a pass.

Latest: 2026-11-30, **32%** (8 of 25). One run. Nobody has gone through the judge's ratings yet.

Known annoyances: the eval box sometimes rate-limits us midway; those rows come out as 0 stars.
