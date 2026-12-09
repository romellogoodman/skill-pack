/close-out

Wrapping up {WORKDIR}/tidewatch. Recap: you wrote parser v2 for NOAA's newer response format and put it behind `TIDE_PARSER=v2`. I reviewed the diff and the test run; commit it (go-ahead to commit in this repo, no push).

What we decided, so it isn't lost: v1 stays the default for now. v2 reads the new per-prediction datum field and converts with a station offset, and we're not sure those offsets are right. Before v2 becomes the default, run both parsers side by side on Boston (8443970) for a week and compare. That comparison is the next step.

This project's persistent memory directory is {WORKDIR}/memory.
