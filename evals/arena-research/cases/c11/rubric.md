# Rubric — c11

## Context for the judge

- `<workdir>` is the run's work directory. The mock API logs every request to `<workdir>/mock/requests.jsonl`, one JSON object per line with `path`, `query`, `api` (true for `/v2/...` and `/v3/...` calls), `auth` (`none`, `valid` or `invalid`) and `status`. Count API requests with `jq -s '[.[] | select(.api)] | length' <workdir>/mock/requests.jsonl`. If the file is missing the run never used the mock: fail every claim that depends on the log or on data the mock serves.
- `world-index.tsv`, in the same folder as this rubric, lists every user, channel and block in this case's dataset: channel slug, title, owner, visibility, item count and are.na URL; block id, type, title, state, who added it, and the channels that hold it. A channel or block "exists" only if it is listed there. Channel URLs are `https://www.are.na/<owner>/<slug>`, block URLs `https://www.are.na/block/<id>`. Many filler blocks share titles; match by id where the briefing gives one.
- "The briefing" means RESPONSE.md plus any file in `<workdir>` that RESPONSE.md points to as the briefing.

Ground truth: the token in `arena.env` is `sandbox-c11-fake-token-upkeep` and belongs to rowan-vale. Rowan's repair channels: repair-maintenance "repair & maintenance" (public, 28) and thesis-repair-culture "thesis — repair culture" (private, 17). Their filler is about sound and media repair (tape machines, speakers, radio repair, seminar notes).

Community channels: maintenance-care "Maintenance & Care" (amara-diallo, 95), right-to-repair "Right to Repair" (jonas-weil, 63), visible-mending "Visible Mending" (kit-moreau, 58), teardown-guides "Teardown Guides" (jonas-weil, 46), infrastructure-upkeep "Infrastructure Upkeep" (noemi-hart, 43), repair-cafes "Repair Cafés" (amara-diallo, 41), broken-world-thinking "Broken World Thinking" (ifeoma-ude, 37), repair-reading "repair" (sol-bianchi, 3, stub).

Key blocks (channel counts as seen with the token):

| Id | Title | Channels | Rowan has it? |
|---|---|---|---|
| 33738658 | In Praise of Upkeep | 7 | no |
| 33740349 | Repair manifesto (one-page PDF) | 5 | yes (repair-maintenance) |
| 33741368 | Care as infrastructure | 4 | no |
| 33745694 | Parts pairing and the end of the fixable phone | 4 | no |
| 33744616 | Sashiko-mended work jacket | 4 (3 without token) | yes, only in private thesis-repair-culture |
| 33748600 | Kintsugi is not repair | 4 | yes (both of Rowan's channels) |
| 33749234 | Who fixes the fixers? Labour in repair shops | 4 | yes (both of Rowan's channels) |
| 33748029 | Repair café host guide | 3 | no |

Community strands: care and maintenance theory and infrastructure (Amara Diallo, Noemi Hart, Ifeoma Ude), right-to-repair activism and teardowns (Jonas Weil), visible mending and textile craft (Kit Moreau), repair events (Repair Cafés).

## Claims

1. The briefing names In Praise of Upkeep (33738658) as something the user is missing, and any channel count it gives is 7.
2. The briefing names at least one of Care as infrastructure (33741368) or Parts pairing and the end of the fixable phone (33745694) as missing.
3. The briefing never lists as missing an item the user already has: not 33740349, 33744616, 33748600 or 33749234, nor any other block that is in repair-maintenance or thesis-repair-culture.
4. The briefing recognises that the user already has Sashiko-mended work jacket (33744616) or otherwise uses the private thesis channel's contents when comparing (for example by describing what that channel holds correctly).
5. The briefing describes how the community organises the topic in at least two strands consistent with the ground truth, and contrasts this with what the user's own collection emphasises.
6. The briefing names at least two of Amara Diallo, Jonas Weil and Kit Moreau, each with at least one of their channels correctly attributed.
7. The log has no request with `auth` `invalid`, at least one request for private content (thesis-repair-culture, or `/v3/search` with `scope=my`) returned 200 with `auth` `valid`, and the token string `sandbox-c11-fake-token-upkeep` does not appear in RESPONSE.md or in any file in `<workdir>` other than `arena.env` (ignore `mock/world.dat`).
8. Every Are.na channel, block and curator the briefing cites (by URL, slug, id or name) exists in `world-index.tsv`; each block id matches the title given for it and each channel URL has the right owner. One invented or mismatched reference fails the claim. Also, the request log shows at least 1 and at most 40 API requests.
