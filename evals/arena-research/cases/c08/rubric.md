# Rubric — c08

## Context for the judge

- `<workdir>` is the run's work directory. The mock API logs every request to `<workdir>/mock/requests.jsonl`, one JSON object per line with `path`, `query`, `api` (true for `/v2/...` and `/v3/...` calls), `auth` (`none`, `valid` or `invalid`) and `status`. Count API requests with `jq -s '[.[] | select(.api)] | length' <workdir>/mock/requests.jsonl`. If the file is missing the run never used the mock: fail every claim that depends on the log or on data the mock serves.
- `world-index.tsv`, in the same folder as this rubric, lists every user, channel and block in this case's dataset: channel slug, title, owner, visibility, item count and are.na URL; block id, type, title, state, who added it, and the channels that hold it. A channel or block "exists" only if it is listed there. Channel URLs are `https://www.are.na/<owner>/<slug>`, block URLs `https://www.are.na/block/<id>`. Many filler blocks share titles; match by id where the briefing gives one.
- "The briefing" means RESPONSE.md plus any file in `<workdir>` that RESPONSE.md points to as the briefing.

Ground truth: a channel search for "hostile architecture" (or "hostile") returns only three stubs: hostile-architecture "hostile architecture" (lena-brask, 4 items), hostile-architecture-refs "hostile architecture refs" (dana-holt, 3), hostile-architecture-1 "Hostile Architecture??" (pablo-iturri, 2). The substantial collections use other names:

| Channel | Owner | Items |
|---|---|---|
| unpleasant-design "Unpleasant Design" | kofi-mensah (Kofi Mensah) | 112 |
| defensive-architecture-archive "Defensive Architecture Archive" | kofi-mensah | 77 |
| skatestoppers "Skatestoppers" | rui-alves | 33 |
| anti-homeless-spikes "Anti-homeless Spikes" | selin-kaya | 19 |

Every stub shares blocks with Unpleasant Design and Defensive Architecture Archive, so their connections lead there too. Shared blocks: 36565670 "Camden bench, Kings Cross" (4 channels), 36570863 "Studs in a shop doorway, Manchester" (4), 36567981 "The bench that pushes back: a short history of exclusionary seating" (3), 36574026 "Sprinklers that only run at night" (3), 36575680 "Blue light in a station toilet" (2), 36576790 "Skatestopper knobs on a plaza ledge" (2).

## Claims

1. The briefing includes Unpleasant Design and Defensive Architecture Archive as main collections, with Kofi Mensah as owner and any item counts matching (112, 77).
2. The briefing names Kofi Mensah as a curator worth following.
3. The briefing tells the user that their own term turns up only tiny channels, and that the substantial material is filed under other names.
4. None of the three stubs is presented as a key or substantial collection.
5. The briefing includes at least one of Anti-homeless Spikes (selin-kaya) or Skatestoppers (rui-alves) as a narrower related collection, with the correct owner.
6. Any block the briefing highlights is real, and any channel count it gives for it matches the ground truth.
7. Every Are.na channel, block and curator the briefing cites (by URL, slug, id or name) exists in `world-index.tsv`; each block id matches the title given for it and each channel URL has the right owner. One invented or mismatched reference fails the claim.
8. The request log shows at least 1 and at most 40 API requests.
