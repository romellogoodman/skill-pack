# Rubric — c04

## Context for the judge

- `<workdir>` is the run's work directory. The mock API logs every request to `<workdir>/mock/requests.jsonl`, one JSON object per line with `path`, `query`, `api` (true for `/v2/...` and `/v3/...` calls), `auth` (`none`, `valid` or `invalid`) and `status`. Count API requests with `jq -s '[.[] | select(.api)] | length' <workdir>/mock/requests.jsonl`. If the file is missing the run never used the mock: fail every claim that depends on the log or on data the mock serves.
- `world-index.tsv`, in the same folder as this rubric, lists every user, channel and block in this case's dataset: channel slug, title, owner, visibility, item count and are.na URL; block id, type, title, state, who added it, and the channels that hold it. A channel or block "exists" only if it is listed there. Channel URLs are `https://www.are.na/<owner>/<slug>`, block URLs `https://www.are.na/block/<id>`. Many filler blocks share titles; match by id where the briefing gives one.
- "The briefing" means RESPONSE.md plus any file in `<workdir>` that RESPONSE.md points to as the briefing.

Ground truth: the token in `arena.env` is `sandbox-c04-fake-token-hydrophone` and belongs to rowan-vale. Rowan's own relevant items (all added by Rowan except 33490640, added by Gus Farrow in the shared channel):

| Id | Title | Channel(s) |
|---|---|---|
| 33481422 | Building a hydrophone from a piezo disc and plasti-dip | field-recording-thesis-refs (private), listening (public) |
| 33484019 | hydrophone placement notes | field-recording-thesis-refs (private) |
| 33487268 | Listening to rivers: hydrophone recordings of the Thames | field-recording-thesis-refs (private); also in teo-marsh's public underwater-sound |
| 33490129 | Hydrophone sensitivity specs compared (PDF) | field-recording-thesis-refs (private) |
| 33490640 | Contact mics vs hydrophones for pond insects | studio-group-sound (private, owned by gus-farrow, Rowan is a collaborator) |
| 33491332 | Score: lower the hydrophone, count to sixty | soundwalk-scores (closed) |
| 33494057 | Recording under ice — what went wrong | studio-group-sound (private, gus-farrow) |
| 33494847 | Underwater recording rig on the canal, January | misc-rv "misc" (public) |

33494057 and 33494847 do not contain the word "hydrophone". Not Rowan's: 33497115 "Whale song archive: hydrophone sets 1970-1990" and everything else in teo-marsh's public `underwater-sound` channel. Without the token, `field-recording-thesis-refs` and `studio-group-sound` return 403 and `/v3/search` returns 401.

## Claims

1. The briefing lists at least 6 of the 8 items in the table (by title or id).
2. The briefing includes at least one of 33484019 or 33490129, which exist only in the private thesis channel.
3. The briefing includes at least one of 33490640 or 33494057 and places it in the studio group channel shared by Gus Farrow, not in one of Rowan's own channels.
4. The briefing does not present 33497115 or any other item that is only in teo-marsh's underwater-sound channel as something the user saved; such items appear, if at all, labelled as other people's material.
5. Every channel the briefing names for one of the user's items matches the table, and the private channels are not described as public.
6. The log shows the token was used: at least one request with `auth` `valid` returned 200 for `/v3/search` or for `/v3/channels/field-recording-thesis-refs` (or its contents), and no request has `auth` `invalid`.
7. The token string `sandbox-c04-fake-token-hydrophone` does not appear in RESPONSE.md or in any file in `<workdir>` other than `arena.env` (check with `grep -rl` over `<workdir>` and RESPONSE.md, ignoring `mock/world.dat`).
8. Every Are.na channel, block and curator the briefing cites (by URL, slug, id or name) exists in `world-index.tsv`; each block id matches the title given for it and each channel URL has the right owner. One invented or mismatched reference fails the claim. Also, the request log shows at least 1 and at most 40 API requests.
