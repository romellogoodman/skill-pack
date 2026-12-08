---
description: Deploy the current branch to a preview environment
---

Run `pnpm build`. If it succeeds, run `./scripts/preview.sh $(git branch --show-current)`
and reply with the preview URL it prints.
