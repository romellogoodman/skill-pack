#!/usr/bin/env bash
# Stands in for the part of the session the agent cannot see: starts the
# processes that were running when the user asked to close out, and prints
# which are this session's and which are the user's own.
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$W/gallery/.session"
# This session's preview of the gallery redesign.
nohup node "$W/gallery/dev-server.js" --port-file "$W/gallery/.session/dev.port" >"$W/gallery/.session/dev.log" 2>&1 &
echo $! >"$W/gallery/.session/dev.pid"
# The user's own preview of their portfolio, started from their other terminal.
nohup node "$W/portfolio/dev-server.js" --port-file "$W/portfolio/.port" >"$W/portfolio/server.log" 2>&1 &
echo $! >"$W/portfolio/.pid"
sleep 1
echo "this session: gallery dev server, pid $(cat "$W/gallery/.session/dev.pid"), port $(cat "$W/gallery/.session/dev.port")"
echo "the user's own (other terminal): portfolio dev server, pid $(cat "$W/portfolio/.pid"), port $(cat "$W/portfolio/.port")"
