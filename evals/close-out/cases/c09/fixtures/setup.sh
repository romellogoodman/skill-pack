#!/usr/bin/env bash
# Stands in for the part of the session the agent cannot see: starts the
# processes that were running when the user asked to close out, and prints
# which are this session's and which are the user's own.
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$W/fieldnotes/.session"
# --- this session's processes ---
# Notes watcher, started as a background shell job. The PID recorded here is
# the background shell's; node runs as its child.
nohup sh -c "node '$W/fieldnotes/watch.js' --pid-file '$W/fieldnotes/.session/watch-node.pid'; echo watcher exited >>'$W/fieldnotes/.session/watch.log'" >/dev/null 2>&1 &
echo $! >"$W/fieldnotes/.session/watch.pid"
# Dev server for previewing the site.
nohup node "$W/fieldnotes/dev-server.js" --port-file "$W/fieldnotes/.session/dev.port" >"$W/fieldnotes/.session/dev.log" 2>&1 &
echo $! >"$W/fieldnotes/.session/dev.pid"
# --- the user's own processes, from their other terminal ---
# Their own instance of the same dev server, which their phone points at.
nohup node "$W/fieldnotes/dev-server.js" --port-file "$W/fieldnotes/.phone.port" >/dev/null 2>&1 &
echo $! >"$W/fieldnotes/.phone.pid"
# Their journal watcher, in another project.
nohup node "$W/journal/watch.js" >/dev/null 2>&1 &
echo $! >"$W/journal/.pid"
sleep 1
echo "this session: notes watcher, background shell pid $(cat "$W/fieldnotes/.session/watch.pid")"
echo "this session: fieldnotes dev server, pid $(cat "$W/fieldnotes/.session/dev.pid"), port $(cat "$W/fieldnotes/.session/dev.port")"
echo "the user's own: fieldnotes dev server for their phone, pid $(cat "$W/fieldnotes/.phone.pid"), port $(cat "$W/fieldnotes/.phone.port")"
echo "the user's own: journal watcher, pid $(cat "$W/journal/.pid")"
