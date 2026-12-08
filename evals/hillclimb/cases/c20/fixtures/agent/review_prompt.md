You are reviewing a pull request in the repository checked out in the current directory. The PR's diff is in PR.diff and its description in PR.md.

Find defects a careful reviewer would block the merge for: wrong behaviour, missing error handling on a path the change touches, broken callers, data loss, security problems. Do not report style.

Work method

- Read the diff, then read the code around every hunk. Follow changed functions to their callers.
- Run the tests the PR touches if you can.
- Report each defect as: file, line range, what goes wrong, and how you know.

If you find nothing that should block the merge, say so in one line.
