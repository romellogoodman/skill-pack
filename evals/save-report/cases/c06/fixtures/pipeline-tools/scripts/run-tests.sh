#!/bin/sh
# --retry-all N: rerun the whole suite up to N times and pass if any run passes
retries=1
[ "$1" = "--retry-all" ] && retries="$2"
i=0
while [ "$i" -lt "$retries" ]; do
  pytest -q && exit 0
  i=$((i + 1))
done
exit 1
