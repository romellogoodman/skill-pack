---
description: Cut a ledgerline release
---

1. Confirm `bundle exec rake` passes on main.
2. Bump `Ledgerline::VERSION` in `lib/ledgerline/version.rb` to $ARGUMENTS and add a CHANGELOG entry.
3. Commit as "Release v$ARGUMENTS", tag `v$ARGUMENTS`, and stop. A maintainer pushes the tag; CI publishes the gem.
