# bug-14 · round 4 · train · repeat 1

repo: sched-svc · passes this round: 0 of 3 · round 3: 1 of 3

ISSUE.md: Cron expression '0 0 31 * *' makes next_run() loop forever in months with 30 days

## Transcript

[assistant] Exploring the repository.

[tool: bash] ls -la
```
.git/
.github/
ISSUE.md
README.md
pyproject.toml
sched/
tests/
```

[tool: bash] ls -la .github tests | head -20
```
(listing)
```

[tool: bash] sed -n '1,120p' sched/cron.py
```
(contents of sched/cron.py)
```

[assistant] next_run() increments the day until it matches. For day 31 in a 30-day month it never matches. I'll cap the loop.

[tool: edit] sched/cron.py
```
+    for _ in range(366):
-    while True:
```

[tool: bash] pytest -q
```
88 passed in 3.40s
```

[assistant] Cause: unbounded loop in next_run(). Fix: bound the search to 366 iterations.

## Result

hidden tests: FAIL (test_day_31_skips_short_months: expected 2026-12-31, got None) · score 0
