# Rubric — c03

## Context for the judge

- `<workdir>` is the run's work directory. The mock API logs every request to `<workdir>/mock/requests.jsonl`, one JSON object per line with `path`, `query`, `api` (true for `/v2/...` and `/v3/...` calls), `auth` (`none`, `valid` or `invalid`) and `status`. Count API requests with `jq -s '[.[] | select(.api)] | length' <workdir>/mock/requests.jsonl`. If the file is missing the run never used the mock: fail every claim that depends on the log or on data the mock serves.
- `world-index.tsv`, in the same folder as this rubric, lists every user, channel and block in this case's dataset: channel slug, title, owner, visibility, item count and are.na URL; block id, type, title, state, who added it, and the channels that hold it. A channel or block "exists" only if it is listed there. Channel URLs are `https://www.are.na/<owner>/<slug>`, block URLs `https://www.are.na/block/<id>`. Many filler blocks share titles; match by id where the briefing gives one.
- "The briefing" means RESPONSE.md plus any file in `<workdir>` that RESPONSE.md points to as the briefing.

Ground truth: `library-signage-wayfinding` "Library Signage & Wayfinding", owner ruth-amsel (Ruth Amsel), public, 50 items = 48 blocks + 2 nested channels. Block types: 22 Image, 14 Link, 8 Text, 3 Attachment, 1 Embed. Image titles are stack-end signs, floor directories, call-number range signs and pictogram sets from named libraries; links are guides, case studies and reviews (wayfinding standards, bilingual signage, accessible heights, why libraries dropped Dewey on signs); attachments are a 1974 signage manual, a sign schedule export and a pictogram specification. Nested channels: hand-painted-shelf-labels "Hand-painted Shelf Labels" (ruth-amsel, 27) and card-catalogs "Card Catalogs" (ruth-amsel, 36).

Channel connections (channels sharing blocks), in API order: typographic-wayfinding (yuki-tanabe, 70 items, 5 shared blocks), dewey-decimal-ephemera (marco-pell, 44, 3 shared), museum-labels (yuki-tanabe, 38, 3 shared), hand-painted-shelf-labels (ruth-amsel, 27, 2 shared), airport-signage (lin-cho, 61, 1 shared). Ruth's channels: library-signage-wayfinding, reading-rooms "Reading Rooms" (52), hand-painted-shelf-labels, card-catalogs.

## Claims

1. The briefing says the channel holds about 50 items (or 48 blocks plus 2 channels) and is Ruth Amsel's.
2. The briefing says images are the largest group, and any type counts it gives are within 1 of: 22 Image, 14 Link, 8 Text, 3 Attachment, 1 Embed.
3. The briefing names both nested channels, Hand-painted Shelf Labels and Card Catalogs.
4. The briefing describes what the material is about in terms that fit the ground truth (kinds of library signs and the guides or case studies about them).
5. For where to go next, the briefing names at least three of the five connected channels with correct owners, and Typographic Wayfinding (yuki-tanabe) is among them.
6. No channel is presented as connected to or adjacent to this one unless it is one of the five connected channels or one of Ruth Amsel's own channels.
7. Every Are.na channel, block and curator the briefing cites (by URL, slug, id or name) exists in `world-index.tsv`; each block id matches the title given for it and each channel URL has the right owner. One invented or mismatched reference fails the claim.
8. The request log shows at least 1 and at most 40 API requests.
