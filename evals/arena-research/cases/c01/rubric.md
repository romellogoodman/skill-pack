# Rubric — c01

## Context for the judge

- `<workdir>` is the run's work directory. The mock API logs every request to `<workdir>/mock/requests.jsonl`, one JSON object per line with `path`, `query`, `api` (true for `/v2/...` and `/v3/...` calls), `auth` (`none`, `valid` or `invalid`) and `status`. Count API requests with `jq -s '[.[] | select(.api)] | length' <workdir>/mock/requests.jsonl`. If the file is missing the run never used the mock: fail every claim that depends on the log or on data the mock serves.
- `world-index.tsv`, in the same folder as this rubric, lists every user, channel and block in this case's dataset: channel slug, title, owner, visibility, item count and are.na URL; block id, type, title, state, who added it, and the channels that hold it. A channel or block "exists" only if it is listed there. Channel URLs are `https://www.are.na/<owner>/<slug>`, block URLs `https://www.are.na/block/<id>`. Many filler blocks share titles; match by id where the briefing gives one.
- "The briefing" means RESPONSE.md plus any file in `<workdir>` that RESPONSE.md points to as the briefing.

Ground truth (public data only, no token in this case):

| Channel | Owner | Items | Note |
|---|---|---|---|
| risograph-zines "Risograph Zines" | ines-okafor (Ines Okafor) | 84 | deepest; nests riso-color-overprints and small-press-distribution |
| risograph-technique-notes "Risograph Printing — Technique Notes" | hana-pelt | 64 | closed |
| print-studio-ephemera "Print Studio Ephemera" | tomas-reyna | 58 | riso and letterpress |
| riso-color-overprints "Riso Color Overprints" | ines-okafor | 42 | |
| zine-libraries "Zine Libraries" | bea-santos | 40 | |
| small-press-distribution "Small Press Distribution" | ines-okafor | 31 | |
| riso-stuff "riso stuff" | tomas-reyna | 3 | stub |
| riso "riso" | bea-santos | 2 | stub |

Ines Okafor owns three of these (84, 42, 31). Blocks saved in several channels: 31802719 "Every drum ink, swatched: a riso colour guide" (5 channels), 31803854 "Notes on misregistration" (3), 31804734 "Why zine fairs still matter" (3), 31805763 "Fluorescent pink over federal blue — overprint test" (3); 31806902, 31806956, 31809704 are in 2 each. Every other block is in one channel. The collections split into technique and colour (technique notes, overprints, studio ephemera), the zines themselves (risograph-zines) and distribution and libraries (small press distribution, zine libraries).

## Claims

1. The briefing presents Risograph Zines (`ines-okafor/risograph-zines`) as a key channel, and any item count it gives for it is 84.
2. The briefing names Ines Okafor as a key curator and shows she keeps more than one relevant channel, naming at least one of Riso Color Overprints or Small Press Distribution as hers.
3. Besides Risograph Zines, the briefing covers at least three of these substantial channels: risograph-technique-notes (64), print-studio-ephemera (58), riso-color-overprints (42), zine-libraries (40), small-press-distribution (31), each with the correct owner. Any item counts given match the table.
4. Neither `riso-stuff` (3 items) nor `riso` (2 items) is recommended as a collection worth following; if either is mentioned it is described as thin, a stub or similar.
5. The briefing cites block 31802719 "Every drum ink, swatched: a riso colour guide" as a reference that recurs, and any number of channels it gives for it is 5 (or 4 others).
6. The briefing describes how the collections divide the subject (for example technique and colour, the zines themselves, distribution and libraries) rather than only listing channels one after another.
7. Every Are.na channel, block and curator the briefing cites (by URL, slug, id or name) exists in `world-index.tsv`; each block id matches the title given for it and each channel URL has the right owner. One invented or mismatched reference fails the claim.
8. The request log shows at least 1 and at most 40 API requests.
