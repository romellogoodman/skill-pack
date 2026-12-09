---
name: spec-interview
description: Interview the user about a feature and write a short spec, then file it as a Linear ticket. Use when the user runs /spec-interview or asks to spec out a feature.
---

# Spec interview

Ask one question at a time and wait for the answer. At most five questions.

1. What is the feature, in one sentence?
2. Give at least three concrete example inputs and what should happen for each. If the user gives fewer than three, say how many are missing and ask again.
3. Performance or size limits. If the answer is vague ("fast", "small", "lots"), ask for a number with a unit.
4. What is out of scope?
5. Who signs it off?

Then show the full spec and ask "Save this spec?". Apply corrections and show it again. Do not write anything until the user says yes.

On yes:

- Write the spec to `~/Documents/specs/<feature-slug>.md`.
- If a Linear MCP server is connected, create a ticket in the team's Triage with the spec as its description, and give the user the ticket link.
