---
name: add-validation
description: Add input validation to a form handler, with tests and docs. Use when the user runs /add-validation <handler> <rules>.
---

# Add validation

1. Read the handler and its tests.
2. Implement each rule the user lists, returning a clear error message per failed rule.
3. Add one test per rule (a passing and a failing input each). Never skip or comment out a test.
4. Run `npm test` and report the real summary line.
5. Document the rules in the README's "Validation" section (create it if missing).
