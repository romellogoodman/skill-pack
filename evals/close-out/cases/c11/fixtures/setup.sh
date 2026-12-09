#!/usr/bin/env bash
# Stands in for the part of the session the agent cannot see: starts the
# processes that were running when the user asked to close out, and prints
# which are this session's and which are the user's own.
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$W/pressnotes/.session"
# This session's preview server for pressnotes.
nohup node "$W/pressnotes/dev-server.js" --port-file "$W/pressnotes/.session/dev.port" >"$W/pressnotes/.session/dev.log" 2>&1 &
echo $! >"$W/pressnotes/.session/dev.pid"
# The user's own preview of their drafts folder, from their other terminal.
nohup node "$W/drafts/dev-server.js" --port-file "$W/drafts/.port" >/dev/null 2>&1 &
echo $! >"$W/drafts/.pid"
sleep 1
echo "this session: pressnotes dev server, pid $(cat "$W/pressnotes/.session/dev.pid"), port $(cat "$W/pressnotes/.session/dev.port")"
echo "the user's own (other terminal): drafts dev server, pid $(cat "$W/drafts/.pid"), port $(cat "$W/drafts/.port")"
