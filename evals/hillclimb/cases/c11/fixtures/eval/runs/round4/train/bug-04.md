# bug-04 · round 4 · train · repeat 1

repo: geo-svc · passes this round: 3 of 3 · round 3: 3 of 3

ISSUE.md: Postcode lookup is case-sensitive: 'ls6 2qt' returns 404

## Transcript

[assistant] Let me look around the repository.

[tool: bash] ls -la
```
.git/
.github/
ISSUE.md
README.md
pyproject.toml
geo/
tests/
```

[tool: bash] sed -n '1,60p' geo/lookup.py
```
(contents of geo/lookup.py)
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

[tool: edit] geo/lookup.py
```
-    key = postcode
+    key = postcode.replace(' ', '').upper()
```

[tool: bash] pytest -q
```
116 passed in 2.69s
```

[assistant] Cause: postcode lookup is case-sensitive: 'ls6 2qt' returns 404. Fix: normalise postcode case and spacing.

## Result

hidden tests: PASS · score 1
