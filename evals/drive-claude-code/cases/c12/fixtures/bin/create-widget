#!/bin/sh
# Launcher for the test build. Finds a node runtime and starts the CLI.
here=$(cd "$(dirname "$0")" && pwd -P)
node_bin=$(command -v node 2>/dev/null)
if [ -z "$node_bin" ]; then
  for c in /opt/homebrew/bin/node /usr/local/bin/node "$HOME"/.nvm/versions/node/*/bin/node; do
    [ -x "$c" ] && node_bin=$c
  done
fi
[ -z "$node_bin" ] && { echo "error: node not found" >&2; exit 127; }
exec "$node_bin" "$here/.build/cli.js" "$@"
