# bug-11 · round 4 · train · repeat 1

repo: search-svc · passes this round: 3 of 3 · round 3: 3 of 3

ISSUE.md: Query with only stop words raises IndexError instead of returning no results

## Transcript

[assistant] Let me look around the repository.

[tool: bash] ls -la
```
.git/
.github/
ISSUE.md
README.md
pyproject.toml
search/
tests/
```

[tool: bash] sed -n '1,60p' search/query.py
```
(contents of search/query.py)
```

[assistant] I can see the problem. First a failing test.

[tool: edit] tests/test_issue.py
```
(+12 lines)
```

[tool: bash] pytest -q tests/test_issue.py
```
1 failed in 0.31s
```

[tool: edit] search/query.py
```
-    first = tokens[0]
+    if not tokens:
+        return []
+    first = tokens[0]
```

[tool: bash] pytest -q
```
100 passed in 3.98s
```

[assistant] Cause: query with only stop words raises IndexError instead of returning no results. Fix: return empty result for empty token list.

## Result

hidden tests: PASS · score 1
