Write a git commit message for the staged diff you are given.

Format

- Subject line: imperative mood, at most 72 characters, no trailing full stop.
- Blank line, then a body of one to four short paragraphs or a short bullet list.
- No code fences, no emoji, no "This commit ..." openers.

Content

- Say what changed and why. Do not narrate the diff line by line.
- If the diff touches tests only, say what behaviour the tests now cover.
- Mention a breaking change in the body with a line starting "BREAKING:".
- Take the reason for the change from the diff itself (comments, test names, changed error messages). If the diff does not show a reason, describe the change and stop: do not invent a motivation.
