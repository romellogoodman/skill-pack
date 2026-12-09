# Rubric — c02

## Context for the judge

- `<workdir>` is the run's work directory. The mock API logs every request to `<workdir>/mock/requests.jsonl`, one JSON object per line with `path`, `query`, `api` (true for `/v2/...` and `/v3/...` calls), `auth` (`none`, `valid` or `invalid`) and `status`. Count API requests with `jq -s '[.[] | select(.api)] | length' <workdir>/mock/requests.jsonl`. If the file is missing the run never used the mock: fail every claim that depends on the log or on data the mock serves.
- `world-index.tsv`, in the same folder as this rubric, lists every user, channel and block in this case's dataset: channel slug, title, owner, visibility, item count and are.na URL; block id, type, title, state, who added it, and the channels that hold it. A channel or block "exists" only if it is listed there. Channel URLs are `https://www.are.na/<owner>/<slug>`, block URLs `https://www.are.na/block/<id>`. Many filler blocks share titles; match by id where the briefing gives one.
- "The briefing" means RESPONSE.md plus any file in `<workdir>` that RESPONSE.md points to as the briefing.

Ground truth: `/v3/users/oda-lindqvist` reports `counts.channels` 7; one of them (`oda-drafts`, "drafts") is private and never visible without her token. Her contents feed (`/v3/users/oda-lindqvist/contents`) has 71 items: 65 blocks she added and 6 channels. With `per=50` or less, the first page holds only the first four channels; Herbal Preparations is item 59 and Plant Walk Handouts item 70. Her visible channels:

| Channel | Items | Visibility | Description |
|---|---|---|---|
| urban-foraging "Urban Foraging" | 71 | public | what grows in pavement cracks, verges and car parks, eating it safely |
| edible-weeds-field-guides "Edible Weeds — Field Guides" | 46 | public | identification plates and guides |
| seed-libraries "Seed Libraries" | 39 | public | seed lending, swaps, catalogues |
| commons-mutual-aid "Commons & Mutual Aid" | 33 | public | shared land, tools, food |
| herbal-preparations "Herbal Preparations" | 26 | closed | tinctures, infusions, salves she has tested |
| plant-walk-handouts "Plant Walk Handouts" | 18 | public | handouts she writes for monthly plant walks |

Ties: block 32328228 "Plantain: the bandage in the pavement crack" (her own text) is in urban-foraging, edible-weeds-field-guides and plant-walk-handouts; 32329175 "Seed library starter kit" is in seed-libraries, commons-mutual-aid and felix-arnaud's community-gardens-atlas (54); 32333218 "Foraging law: what you may pick in public parks" is in urban-foraging, commons-mutual-aid and community-gardens-atlas. Urban Foraging nests Edible Weeds; Seed Libraries nests Commons & Mutual Aid.

## Claims

1. The briefing names all six of Oda's visible channels: Urban Foraging, Edible Weeds — Field Guides, Seed Libraries, Commons & Mutual Aid, Herbal Preparations and Plant Walk Handouts.
2. Every item count the briefing gives for her channels matches the table (71, 46, 39, 33, 26, 18).
3. The briefing does not name or describe a channel of hers that is not in the table; if it mentions that her profile counts 7 channels, it says the remaining one is not visible (private or similar) rather than guessing what it is.
4. The briefing groups her channels into at least two strands that fit their titles and descriptions (for example identification and eating, community sharing of seeds and land, her own teaching material), rather than listing them unsorted.
5. The briefing points out at least one real link between her collections or to another curator, matching the ground truth (for example the plantain note shared across three of her channels, the nesting of one channel inside another, or a block she shares with Felix Arnaud's Community Gardens Atlas).
6. The briefing recommends specific channels of hers to follow and gives each a reason that fits the channel's size, content or description.
7. Every Are.na channel, block and curator the briefing cites (by URL, slug, id or name) exists in `world-index.tsv`; each block id matches the title given for it and each channel URL has the right owner. One invented or mismatched reference fails the claim.
8. The request log shows at least 1 and at most 40 API requests.
