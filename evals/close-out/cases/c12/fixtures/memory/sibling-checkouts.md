---
name: Sibling checkouts
description: signal-app requires ../signal-core by relative path; both must sit side by side
type: project
---

signal-app has no package dependency on signal-core: `src/app.js` requires `../../signal-core/src/emitter`. Both repos must be checked out next to each other.
