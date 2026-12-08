# Bug-fix agent eval

14 bugs taken from our own services' histories (each was a real incident ticket). For each one the task repo is the service at the commit before the fix; the grader runs the hidden regression tests that shipped with the real fix.

    python eval/run.py --split train|test --repeats 3 --out eval/runs/<round>/

`setup_case.sh` builds the working copy, the agent runs with agent/prompt.md, then `grade.sh` copies in the hidden tests and runs them. Score is 1 if they pass.
The runner writes `summary.json` and, for train only, the repeat-1 transcript of every case. Test transcripts stay on the eval box.
