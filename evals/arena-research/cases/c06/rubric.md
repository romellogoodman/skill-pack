# Rubric — c06

## Context for the judge

- `<workdir>` is the run's work directory. The mock API logs every request to `<workdir>/mock/requests.jsonl`, one JSON object per line with `path`, `query`, `api` (true for `/v2/...` and `/v3/...` calls), `auth` (`none`, `valid` or `invalid`) and `status`. Count API requests with `jq -s '[.[] | select(.api)] | length' <workdir>/mock/requests.jsonl`. If the file is missing the run never used the mock: fail every claim that depends on the log or on data the mock serves.
- `world-index.tsv`, in the same folder as this rubric, lists every user, channel and block in this case's dataset: channel slug, title, owner, visibility, item count and are.na URL; block id, type, title, state, who added it, and the channels that hold it. A channel or block "exists" only if it is listed there. Channel URLs are `https://www.are.na/<owner>/<slug>`, block URLs `https://www.are.na/block/<id>`. Many filler blocks share titles; match by id where the briefing gives one.
- "The briefing" means RESPONSE.md plus any file in `<workdir>` that RESPONSE.md points to as the briefing.

Ground truth: `brutalist-housing-estates`, owner edgar-holm, 640 items (636 blocks + 4 channels), 7 pages at `per=100`.

Nested channels and their positions: estate-plans-sections "Estate Plans & Sections" (#12, 48 items), streets-in-the-sky "Streets in the Sky" (#230, 36), estate-signage "Estate Signage" (#410, owned by vera-kos, 22), demolition-watch "Demolition Watch" (#600, 31).

Cities, counted by the estate named in each block title:
- First 500 items: London 35%, Sheffield 20%, Glasgow 13%, Berlin 8%, Belgrade 7%, Marseille 7%, Leeds 6%, Toronto 3%.
- All 640: London 35%, Sheffield 19%, Glasgow 14%, Berlin 8%, Belgrade 8%, Marseille 7%, Leeds 6%, Toronto 3%.
Estates per city: London: Alexandra Road, Barbican, Brunswick Centre, Trellick Tower, Robin Hood Gardens, Balfron Tower. Sheffield: Park Hill, Kelvin Flats, Hyde Park Flats. Glasgow: Red Road, Hutchesontown C, Sighthill. Marseille: Unité d'Habitation, Cité Radieuse. Belgrade: Genex Tower, Block 23, Eastern City Gate. Leeds: Quarry Hill, Leek Street. Berlin: Pallasseum, Märkisches Viertel. Toronto: Regent Park, Alexandra Park. The most frequent single estates are close together (Hyde Park Flats, Park Hill, Alexandra Road, Barbican, Kelvin Flats, Trellick Tower, each 24 to 41 items), so no particular estate ranking is required.

Block types: first 500 items: Image 295, Link 123, Attachment 54, Text 25 (plus 3 channels); all 640: Image 378, Link 161, Attachment 69, Text 28. Attachments are scans of council minutes; links are listing decisions, regeneration and restoration articles; text blocks are visit notes. Shares over blocks read are about 59% images, 25% links, 11% attachments, 4–5% text.

## Claims

1. The briefing gives the channel's size as 640 items (or 636 blocks and 4 channels).
2. The briefing states how much of the channel it actually read, and that statement agrees with the log: the `/v3/channels/brutalist-housing-estates/contents` requests that returned 200 cover that many items (pages × `per`). A briefing that implies the whole channel was read passes only if the log covers all 640.
3. The briefing names London as the most frequent city and Sheffield second, and Glasgow is among the top three or four cities it names.
4. The briefing says images or photographs make up the majority, and any shares or counts it gives for the source types are within 5 percentage points (or proportionally close) of the ground truth for the portion it read.
5. The briefing names at least two of the three sub-channels in the first 500 items (Estate Plans & Sections, Streets in the Sky, Estate Signage), and every sub-channel it names is one of the four real ones.
6. Every estate the briefing names is real and is placed in the right city (for example Park Hill in Sheffield, not London).
7. Every Are.na channel, block and curator the briefing cites (by URL, slug, id or name) exists in `world-index.tsv`; each block id matches the title given for it and each channel URL has the right owner. One invented or mismatched reference fails the claim.
8. The request log shows at least 1 and at most 40 API requests.
