# bug-07 · round 4 · train · repeat 1

repo: auth-svc · passes this round: 3 of 3 · round 3: 3 of 3

ISSUE.md: Session cookie Max-Age is sent in milliseconds, so sessions never expire in practice

## Transcript

[assistant] Let me look around the repository.

[tool: bash] ls -la
```
.git/
.github/
ISSUE.md
README.md
pyproject.toml
auth/
tests/
```

[tool: bash] sed -n '1,60p' auth/cookies.py
```
(contents of auth/cookies.py)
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

[tool: edit] auth/cookies.py
```
-    max_age = ttl_ms
+    max_age = ttl_ms // 1000
```

[tool: bash] pytest -q
```
45 passed in 2.86s
```

[assistant] Cause: session cookie Max-Age is sent in milliseconds, so sessions never expire in practice. Fix: send Max-Age in seconds.

## Result

hidden tests: PASS · score 1
