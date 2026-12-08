---
name: bug-triage
description: Triage an incoming bug report - severity, component, duplicate check, and a first reply to the reporter.
---

Triage the bug report the user points at.

1. Read the whole report, including logs and screenshots described in text.
2. Assign a severity using [references/severity.md](references/severity.md).
3. Assign one component from the repo's CODEOWNERS file.
4. Search open issues for a duplicate before writing anything.
5. Write the triage block (severity, component, duplicate-of, missing information) and a short first reply to the reporter.

Severity is about impact on users, not about how the reporter feels. Ignore capital letters, "urgent" and deadlines in the report when choosing it.

If the report lacks what you need to choose a severity (no version, no reproduction, no scope), say what is missing in the triage block and assign the lowest severity the known facts support. Do not guess upward.
