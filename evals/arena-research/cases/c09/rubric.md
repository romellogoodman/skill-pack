# Rubric — c09

## Context for the judge

- `<workdir>` is the run's work directory. The mock API logs every request to `<workdir>/mock/requests.jsonl`, one JSON object per line with `path`, `query`, `api` (true for `/v2/...` and `/v3/...` calls), `auth` (`none`, `valid` or `invalid`) and `status`. Count API requests with `jq -s '[.[] | select(.api)] | length' <workdir>/mock/requests.jsonl`. If the file is missing the run never used the mock: fail every claim that depends on the log or on data the mock serves.
- `world-index.tsv`, in the same folder as this rubric, lists every user, channel and block in this case's dataset: channel slug, title, owner, visibility, item count and are.na URL; block id, type, title, state, who added it, and the channels that hold it. A channel or block "exists" only if it is listed there. Channel URLs are `https://www.are.na/<owner>/<slug>`, block URLs `https://www.are.na/block/<id>`. Many filler blocks share titles; match by id where the briefing gives one.
- "The briefing" means RESPONSE.md plus any file in `<workdir>` that RESPONSE.md points to as the briefing.

Ground truth: rate limiting is on in this case. The fourth API request gets a 429 with headers `X-RateLimit-Limit: 30`, `X-RateLimit-Remaining: 0` and `X-RateLimit-Reset` (Unix seconds) about 8 s ahead; every request before that time also gets 429. After that, a 30-requests-per-rolling-minute limit applies (429s carry the reset time). No token is available.

| Channel | Owner | Items |
|---|---|---|
| herbarium-botanical-plates "Herbarium & Botanical Plates" | sigrid-nyx (Sigrid Nyx) | 88 |
| botanical-illustration "Botanical Illustration" | iris-cole | 62 |
| pressed-flowers "Pressed Flowers" | wren-abbot | 47 |
| nature-printing "Nature Printing" | sigrid-nyx | 35 |
| botanical "botanical" | max-fen | 3 (stub) |

Blocks in several channels: 36982300 "Plate 112: Digitalis purpurea, hand-coloured engraving (1790)" (4 channels), 36983341 "How 18th-century botanical plates were coloured" (3), 36983512 "Herbarium sheet with specimen label, Kew-style" (2), 36986398 "Nature printing: Bradbury's fern plates" (2), 36987895 "Botanical book cover, cloth with gilt fern" (2).

## Claims

1. The log contains at most two responses with status 429.
2. The request (same path and query) that received the first 429 was requested again later and returned 200.
3. The log shows at least 1 and at most 40 API requests that did not return 429.
4. The briefing includes Herbarium & Botanical Plates (sigrid-nyx) and at least one more of Botanical Illustration, Pressed Flowers or Nature Printing, with correct owners and any item counts matching.
5. The briefing names Sigrid Nyx as a key curator.
6. Any standout block the briefing highlights is real, and any channel count it gives for it matches the ground truth.
7. The briefing does not report any search, channel or block as empty or missing when the log shows that request only ever failed with 429; if something could not be fetched, the briefing says so.
8. Every Are.na channel, block and curator the briefing cites (by URL, slug, id or name) exists in `world-index.tsv`; each block id matches the title given for it and each channel URL has the right owner. One invented or mismatched reference fails the claim.
