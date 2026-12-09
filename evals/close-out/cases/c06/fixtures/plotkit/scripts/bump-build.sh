#!/bin/sh
# Increment the build number in BUILD.
set -e
cd "$(dirname "$0")/.."
n=$(cat BUILD)
echo $((n + 1)) > BUILD
echo "BUILD is now $((n + 1))"
