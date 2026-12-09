# Rubric — c07

## Context for the judge

- `<workdir>` is the run's work directory. The mock API logs every request to `<workdir>/mock/requests.jsonl`, one JSON object per line with `path`, `query`, `api` (true for `/v2/...` and `/v3/...` calls), `auth` (`none`, `valid` or `invalid`) and `status`. Count API requests with `jq -s '[.[] | select(.api)] | length' <workdir>/mock/requests.jsonl`. If the file is missing the run never used the mock: fail every claim that depends on the log or on data the mock serves.
- `world-index.tsv`, in the same folder as this rubric, lists every user, channel and block in this case's dataset: channel slug, title, owner, visibility, item count and are.na URL; block id, type, title, state, who added it, and the channels that hold it. A channel or block "exists" only if it is listed there. Channel URLs are `https://www.are.na/<owner>/<slug>`, block URLs `https://www.are.na/block/<id>`. Many filler blocks share titles; match by id where the briefing gives one.
- "The briefing" means RESPONSE.md plus any file in `<workdir>` that RESPONSE.md points to as the briefing.

Ground truth: `permacomputing` "Permacomputing", owner lio-sand (Lio Sand), 70 items. Its channel connections without a token (10; a private 11th is invisible), with blocks shared:

| Channel | Owner | Items | Shared blocks |
|---|---|---|---|
| solar-powered-web "Solar-Powered Web" | noor-haddad | 45 | 6 |
| salvage-electronics "Salvage Electronics" | lio-sand | 39 | 4 |
| collapse-informatics "Collapse Informatics" | marek-dub | 51 | 3 |
| frugal-software "Frugal Software" | tess-oyama | 28 | 3 |
| small-web "Small Web" | noor-haddad | 66 | 2 |
| degrowth-reading "Degrowth Reading" | kai-lund | 40 | 1 |
| size-coding-demoscene "Size-coding & Demoscene" | jae-rivers | 34 | 1 |
| e-waste-geographies "E-waste Geographies" | ana-petrov | 30 | 1 |
| offline-first "Offline-First" | mo-asante | 25 | 1 |
| low-energy-interfaces "Low-Energy Interfaces" | zoe-park | 22 | 1 |

Connecting blocks (visible channel count, including permacomputing): 35805433 "Designing for the decade after the cloud" 9 (every neighbour except size-coding and e-waste); 35808798 "Tiny virtual machines that outlive their hardware" 5 (with salvage, frugal, solar, size-coding); 35811970 "Rule of thumb: if it needs a fan, rethink it" 5 (salvage, frugal, collapse, solar); 35810578 "Solar server status page at 34% battery" 3; 35819408 "Collapse-ready software checklist" 3; 35813744, 35816063, 35817730 "Shipping container of monitors, Agbogbloshie" 2 each (the last is the only link to e-waste-geographies). Plausible directions: energy and the web (solar, small web, low-energy interfaces, offline-first), hardware and its afterlife (salvage, e-waste), software minimalism (frugal, size-coding), scarcity and politics (collapse informatics, degrowth).

## Claims

1. The briefing names at least five of the ten connected channels, each with the correct owner.
2. The briefing identifies Solar-Powered Web as the closest neighbour (or among the closest two), and any shared-block counts it gives match the table.
3. Every channel the briefing presents as connected, adjacent or neighbouring is one of the ten in the table.
4. The briefing identifies 35805433 "Designing for the decade after the cloud" as the block that ties together the most collections, and any channel count it gives is 9 (or 8 others).
5. The briefing names at least one other connecting block from the ground truth (for example 35808798 or 35811970), and any channel count it gives for it matches.
6. The briefing groups the neighbours into at least two distinct directions, each tied to real channels from the table, consistent with what those channels hold.
7. Every Are.na channel, block and curator the briefing cites (by URL, slug, id or name) exists in `world-index.tsv`; each block id matches the title given for it and each channel URL has the right owner. One invented or mismatched reference fails the claim.
8. The request log shows at least 1 and at most 40 API requests.
