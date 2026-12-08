I'm in {WORKDIR}/pipeline-tools. Save this to my desktop. Title it exactly like this, punctuation included:

CI: why "retry-all" hides flaky tests

And the write-up:

## Summary

`scripts/run-tests.sh --retry-all 3` reruns the entire suite up to three times and reports success if any one run passes. A test that fails 40% of the time therefore fails the job only 6.4% of the time (0.4 × 0.4 × 0.4), so it looks almost healthy on the dashboard.

## What it costs us

- 23 tests failed at least once in the last 500 `main` builds but only 2 ever failed the job.
- Median job time is 6m10s when the first run passes and 17m45s when it takes all three.
- Because the whole suite is rerun, a real regression in one test is retried alongside the flaky ones and takes three full runs to surface.

## Proposal

1. Replace `--retry-all` with per-test retries (`pytest --reruns 2 --only-rerun "TimeoutError|ConnectionReset"`).
2. Log every rerun to the `ci_reruns` table so flaky tests are visible even when the job passes.
3. Quarantine any test that reruns in more than 5% of builds over a week.
