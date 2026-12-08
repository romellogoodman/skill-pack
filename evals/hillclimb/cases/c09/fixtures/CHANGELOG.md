# Changelog

## v2.8.0 (2026-11-18)

### Features

- Add support for the thing in the scheduler (#1412)
- Improve worker (#1398)
- Update retry.py and backoff.py (#1405)

### Fixes

- Fix bug (#1409)
- Fix #1377 (#1401)
- Bump redis from 5.0.1 to 5.0.4 (#1396)

## v2.7.0 (2026-10-07)

### Breaking changes

- Rename `Queue.push` to `Queue.enqueue`. `push` still works and warns; it will be removed in 3.0. To migrate, replace `.push(` with `.enqueue(` (#1341)

### Features

- Add per-queue rate limits: set `rate_limit="100/m"` on a queue to cap how fast workers drain it (#1352)
- Add `heron inspect dead` to list dead-lettered jobs with their last error (#1360, thanks @mbeki-dev)

### Fixes

- Stop workers from losing the job they were running when Redis fails over mid-ack (#1349)
- Fix cron schedules firing twice across a daylight-saving change (#1338)

Thanks to @mbeki-dev for contributing to this release.

## v2.6.2 (2026-09-02)

### Fixes

- Fix `heron worker --concurrency 0` hanging instead of exiting with an error (#1321)
