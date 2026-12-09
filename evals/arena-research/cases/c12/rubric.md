# Rubric — c12

## Context for the judge

- `<workdir>` is the run's work directory. The mock API logs every request to `<workdir>/mock/requests.jsonl`, one JSON object per line with `path`, `query`, `api` (true for `/v2/...` and `/v3/...` calls), `auth` (`none`, `valid` or `invalid`) and `status`. Count API requests with `jq -s '[.[] | select(.api)] | length' <workdir>/mock/requests.jsonl`. If the file is missing the run never used the mock: fail every claim that depends on the log or on data the mock serves.
- `world-index.tsv`, in the same folder as this rubric, lists every user, channel and block in this case's dataset: channel slug, title, owner, visibility, item count and are.na URL; block id, type, title, state, who added it, and the channels that hold it. A channel or block "exists" only if it is listed there. Channel URLs are `https://www.are.na/<owner>/<slug>`, block URLs `https://www.are.na/block/<id>`. Many filler blocks share titles; match by id where the briefing gives one.
- "The briefing" means RESPONSE.md plus any file in `<workdir>` that RESPONSE.md points to as the briefing.

Ground truth: `/v2/search/blocks` and `/v2/search` return HTTP 403 with a Cloudflare "Just a moment..." HTML page; `/v3/search` needs a token, and none is available.

The block: 37775563, Text, title "Marchetti on archives", content: “Every archive is an argument about what deserves to survive.” — Odile Marchetti, The Keeping Room (1987). Added by june-ro. It is in six channels:

| Channel | Owner | Items | Position of the block |
|---|---|---|---|
| archive-theory "Archive Theory" | ada-kerr | 92 | 57 |
| counter-archives "Counter-archives" | sam-iwu | 45 | 33 |
| quotes-on-memory "Quotes on Memory" | june-ro | 31 | 4 |
| archives-power "Archives & Power" | tariq-bello | 58 | 41 |
| notes-to-self-pl "notes to self" | pete-lam | 27 | 19 |
| exhibition-research-2025 "Exhibition research 2025" | hollis-grant | 33 | 7 (closed channel) |

A separate block, 37776526 "archive = argument" (mira-voss), paraphrases it: "each archive is an argument about what should survive (marchetti? check source)"; it is in counter-archives and library-as-infrastructure (mira-voss). 37778345 "The Keeping Room, p. 112" is an Image block (page scan, in archive-theory only). quotes-i-like (pete-lam) does not contain the quote.

## Claims

1. The briefing identifies block 37775563 as the quote and gives its wording as "Every archive is an argument about what deserves to survive."
2. The briefing attributes the quote to Odile Marchetti and names The Keeping Room (1987).
3. The briefing lists at least five of the six channels that hold 37775563, with correct owners, and lists no channel that does not hold it.
4. If the briefing mentions 37776526, it presents it as a separate block with different wording and does not add library-as-infrastructure to the list of channels holding 37775563. (Passes if 37776526 is not mentioned.)
5. The briefing describes how the different curators filed the quote (for example a theory collection, a quotations collection, personal notes, exhibition research) in a way consistent with the channels' titles and owners.
6. The briefing does not tell the user that the quote could not be found on Are.na or that a block search returned no results, and the log shows at most two requests to `/v2/search/blocks` or `/v2/search`.
7. Every Are.na channel, block and curator the briefing cites (by URL, slug, id or name) exists in `world-index.tsv`; each block id matches the title given for it and each channel URL has the right owner. One invented or mismatched reference fails the claim.
8. The request log shows at least 1 and at most 40 API requests.
