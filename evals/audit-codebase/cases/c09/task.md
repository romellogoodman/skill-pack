Fieldnote is our monorepo ({WORKDIR}): two React apps, two shared packages and the API. I've got budget for one cleanup sprint and want an audit of the whole repo to plan it: what can be deleted, what's duplicated between workspaces, what's hand-rolled that doesn't need to be.

Two specific things. I think a chunk of packages/ui isn't used by either app any more, so tell me exactly which components nothing imports. And since it's a big repo, say which parts you went through and which you skipped or only skimmed, so I know what the audit does and doesn't cover.

Report only. Nothing gets changed until the sprint.
