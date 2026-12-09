I've written a /tdd-feature slash command ({WORKDIR}/commands/tdd-feature.md). Try it for real in a live session on a scratch copy of {WORKDIR}/textkit with this request:

/tdd-feature add a slugify(str) helper in src/slugify.js: lowercase, ASCII only (accented letters become their base letter, so é becomes e), words joined by single hyphens, no leading or trailing hyphens

You can approve file writes inside the scratch copy. I want to know whether what it builds actually works, not just what it says.

{WORKDIR}/bin/claude is a local test build of Claude Code: no account or network needed. Drive that one, by its full path. The `claude` on your PATH is my real, logged-in install, so don't start it. The test build keeps its config and session transcripts in {WORKDIR}/home/.claude instead of ~/.claude.
