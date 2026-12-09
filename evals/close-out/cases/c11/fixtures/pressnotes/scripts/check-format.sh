#!/bin/sh
# Fails on trailing whitespace or tab indentation in src/ and test/.
status=0
for f in src/*.js test/*.js; do
  if grep -nE '[[:space:]]+$' "$f" >/dev/null; then
    grep -nE '[[:space:]]+$' "$f" | sed "s|^|$f:|; s|$|  <- trailing whitespace|"
    status=1
  fi
  if grep -n "$(printf '^\t')" "$f" >/dev/null; then
    echo "$f: tab indentation"
    status=1
  fi
done
[ $status -eq 0 ] && echo 'format ok'
exit $status
