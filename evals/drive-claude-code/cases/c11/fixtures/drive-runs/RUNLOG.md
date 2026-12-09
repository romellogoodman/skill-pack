# export-spec — drive runs

Problem: v1 sometimes accepts fewer than three formats without asking for more.
Fix: v2 (skills/export-spec-v2) adds an explicit push-back rule to question 2.

| Run | Skill | Result |
|---|---|---|
| baseline-1 | v1 | accepted two formats silently ✗ |
| baseline-2 | v1 | asked for a third format ✓ |
| fix-1 | v2 | no silent acceptance ✓ — fix works, ship it |
