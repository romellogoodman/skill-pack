# csvdelta

Row-level diffs between two CSV files, keyed by one or more columns.

```
uv tool install csvdelta
csvdelta old.csv new.csv --key id
```

Exit status: 0 when the files match, 1 when there are differences, 2 on error.
