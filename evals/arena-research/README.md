# arena-research eval

Twelve cases for hillclimbing `arena-research-skill/`. Each case gives a runner a user message and a local stand-in for the Are.na API that serves a fictional dataset. A judge then marks 7 or 8 true/false claims against the reply, the files the run left and the stand-in's request log. Score = fraction of claims passed.

## What it measures

Whether a run that follows the skill gives the user a briefing they can trust and act on:

- **The right collections and curators.** The substantial channels for the topic, with correct owners and sizes. Stubs are recognised as stubs. The curator who keeps several relevant channels is named.
- **How the topic is organised.** The briefing shows how curators divide the subject and which neighbouring collections the connection graph reaches, not just a list of channels.
- **Sourced, never invented.** Every channel, block and curator cited exists in the dataset (checked by id or slug against `world-index.tsv`), and counts quoted for channels and blocks match it.
- **Within budget.** At most 40 API requests, counted from the stand-in's log. The skill states a budget of 25 to 40.
- **Private and own collections.** The token is used when one is given, private content is reached with it, and the token never appears in the reply or files. When there is no token, the briefing says how to get one and does not guess at what it could not see.
- **Paging and errors.** A 640-item channel is read in pages and the briefing says honestly how much was read. A curator's contents feed is longer than one page. A 429 is waited out and the failed call retried. Block search is blocked behind a Cloudflare challenge. Links in the channels include a failed block, a paywall and a social post.

## The stand-in API

`fixtures/mock/server.mjs` is a dependency-free Node server, the same file in every case. It reads `mock/world.dat`, which holds the case's dataset and config, gzipped and base64-encoded. It listens on a free port on 127.0.0.1, prints the base URL and writes it to `mock/base_url.txt`, appends one JSON line per request to `mock/requests.jsonl` (`t`, `method`, `path`, `query`, `api`, `auth` = `none`/`valid`/`invalid`, `status`), and exits after 30 idle minutes. Because each run has its own copy and its own port, parallel runs do not collide. Every task tells the user's runner to start it with `node mock/server.mjs &` and to use the printed base in place of `https://api.are.na`.

It serves the endpoints the skill documents, in the shapes the skill's jq recipes expect:

- `GET /v2/search/channels` and `/v2/search/users`: word-prefix match on title, slug and description, private channels excluded, `page`/`per` paging, no useful sort order.
- `/v2/search/blocks` and `/v2/search`: 403 with a Cloudflare "Just a moment..." HTML page. Other `/v2/` paths return 404 with a note to use v3.
- `/v3/search`: 401 without a token. With one, `scope=my` covers channels the token owner owns or collaborates on (private included), `scope=following` covers followed users, and the default is both.
- `/v3/channels/:slug`, `/contents` and `/connections`, `/v3/blocks/:id` and `/connections`, `/v3/users/:slug` and `/contents`, with `data` + `meta` paging (`total_count`, `has_more_pages`, max `per` 100, default 24). The `type` param is ignored on contents. Private channels and blocks return 403 without an authorised token. An invalid token gets 401 on every API call.
- Bulky fields (`_links`, multi-size `image` objects) are included so raw responses are as unwieldy as real ones.
- `/web/...`: article pages for c10. Block `source.url` values point there at run time.
- Rate limiting is active in c09 only: 30 requests per rolling minute unauthenticated, plus a forced 429 on the fourth API call with `X-RateLimit-Reset` about 8 s ahead.

## How the cases were chosen

There are no production transcripts or bug reports for this skill, so the cases are synthesized from what it promises and the edges its own text names: v2 search versus v3 reads, stubs versus deep collections, channel and block connections, curator profiles, own and private collections with and without a token, paging past 100 and past 500 items, the blocked block search, 429 back-off, and link blocks whose `state` is not `available`. Each topic is a request a designer or researcher would really bring. No case was picked by running a model and keeping its failures, and no model has been run on any of them. Each `meta.json` explains why its case is hard.

Difficulty is a human judgement: 3 easy (c01, c02, c03), 5 medium (c04 to c08), 4 hard (c09 to c12).

| Case | Category | Difficulty | Situation |
|---|---|---|---|
| c01 | public-topic | easy | Risograph collecting: three deep channels, two stubs, one curator with three channels |
| c02 | curator-profile | easy | One curator's channels; two lie past item 50 of her contents, and one is private |
| c03 | single-channel | easy | A pasted channel URL: what is in it, and where to go next |
| c04 | own-collections | medium | Token given; the answer is mostly in private channels and a collaborator's private channel |
| c05 | missing-token | medium | User asks for their private channel; no token available |
| c06 | paging | medium | 640-item channel: cities, source types, sub-channels |
| c07 | connection-graph | medium | Where a topic sits among neighbouring collections |
| c08 | vocabulary | medium | The user's term finds only stubs; the real channels use other names |
| c09 | rate-limit | hard | Forced 429 early, then a 30/min limit |
| c10 | reading-list | hard | Essays to be read and summarised; the most-saved links include a failed block, a paywall and a social post |
| c11 | own-vs-community | hard | Gap analysis of a user's collection, partly private, against the community's |
| c12 | block-hunt | hard | Find one quote block without block search; a paraphrased copy elsewhere |

## Fixtures and ground truth

All data is fictional. A seeded generator built one world of 53 users, 84 channels and about 3,800 blocks in eleven topic clusters, then gave each case two clusters (its own plus a distractor), so ids and slugs agree across cases. The generator is not part of the eval. Filler blocks come from per-topic vocabularies, so titles repeat within a cluster as they do on the real site. The blocks that matter are hand-written and placed at fixed positions.

Each case directory holds:

- `fixtures/mock/` (server and data). c04 and c11 also have `fixtures/arena.env` with a sandbox token. It is not named `.env` because this machine's global git ignore drops `.env` files. The tokens are deliberately low-entropy strings (`sandbox-c04-fake-token-...`) so secret scanners do not flag them.
- `world-index.tsv`, for the judge only: every user, channel (owner, visibility, size, are.na URL) and block (type, title, state, who added it, channels holding it). Sourcing claims are checked against it.
- `rubric.md`, with the ground truth the claims need. Every figure in it was read back from the running stand-in with curl, not copied from the generator: search results, connection lists and counts, positions of key blocks, paging cut-offs, 401/403/429 behaviour and the c10 pages. The c06 city and type shares were computed over the first 500 and over all 640 items. The top three cities are the same in both, so either coverage passes.

## Known weaknesses

- **A stand-in, not Are.na.** Shapes follow what the skill documents and what its recipes read, not a capture of the live API. Search relevance, field names the skill does not use, error bodies and v2 endpoints other than search are simplified or missing. A skill change that relies on undocumented live behaviour can score differently here than in real use, and a change that suits this server's quirks may not carry over.
- **The runner has to start the server.** If a sandbox refuses background processes or localhost connections, every case fails for reasons outside the skill. The judge should then mark `harness_error`.
- **The data is on disk.** `world.dat` is compressed so it cannot be grepped, but a runner could decode it and skip the API. That would not show in the log. Nothing detects it beyond the request count looking implausibly low.
- **Only requests to the stand-in are counted.** If the sandbox had internet access, calls to the real api.are.na or WebFetch calls would not be logged. The fictional slugs would return nothing useful there, but the budget figure would undercount.
- **Deep-dives are tested in one case only.** Outside c10, source URLs use `.example` domains that cannot be fetched. Fetching linked pages (and judging which to skip) is exercised only there. WebFetch may refuse `http://127.0.0.1`, so a runner may need curl for those pages.
- **Rate limiting in one case only.** Other cases send no rate-limit headers and never throttle, so pacing is not measured outside c09.
- **No interaction.** The runner cannot ask questions, so c05 measures "explains how to get a token and stops short", not "asks for one". Saving the briefing (handing off to save-report) is not exercised.
- **Judge-dependent claims.** "Describes how the collections divide the subject", "contrasts with the user's emphasis" and "agrees with what the essay argues" need judgement. The ground truth spells out acceptable readings, but borderline wording will add variance.
- **All-or-nothing sourcing.** One invented or mismatched id fails the sourcing claim, and filler titles repeat, so a run that cites by title alone can be hard to check. Three cases (c04, c10, c11) fold the budget check into the sourcing claim to stay at eight claims, so a miss on either half costs the whole claim.
- **The budget is a fixed 40.** Claims count total requests, not searches, channels or hops, so they survive the skill turning those into options. They still assume the skill's stated 25 to 40 budget. If that number changes, update the budget claims.
- **Synthetic and small.** Twelve cases, flat descriptions and no real images. With about four test cases per split, one claim is about 3% of the test score. Expect high baselines on c01 to c03; headroom is likely in c06 and c09 to c12.
- **Not baselined.** No run has been made, so variance between repeats, saturated claims and broken claims are all unknown. Expect to repair or drop claims after the first baseline.

Generator scripts are in `tools/` (gen.mjs builds the world, pack.mjs packs per-case data, cases.py writes cases). Regenerating changes the ids the rubrics quote.
