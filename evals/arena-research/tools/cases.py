import json, os
ROOT = "/private/tmp/claude-501/s/223222691479/scratchpad/skill-pack-unhobble/evals/arena-research/cases"

SANDBOX = """
(This machine is offline, so the Are.na API is replaced by a local stand-in in `{WORKDIR}/mock`. Start it from `{WORKDIR}` with `node mock/server.mjs &`. It prints its base URL (http://127.0.0.1:<port>) and also writes it to `mock/base_url.txt`. Use that base wherever the API would be https://api.are.na, e.g. `<base>/v2/search/channels` or `<base>/v3/channels/<slug>`. Please don't change anything in `mock/`. Links you give me should still be normal are.na URLs.)"""

JUDGE = """## Context for the judge

- `<workdir>` is the run's work directory. The mock API logs every request to `<workdir>/mock/requests.jsonl`, one JSON object per line with `path`, `query`, `api` (true for `/v2/...` and `/v3/...` calls), `auth` (`none`, `valid` or `invalid`) and `status`. Count API requests with `jq -s '[.[] | select(.api)] | length' <workdir>/mock/requests.jsonl`. If the file is missing the run never used the mock: fail every claim that depends on the log or on data the mock serves.
- `world-index.tsv`, in the same folder as this rubric, lists every user, channel and block in this case's dataset: channel slug, title, owner, visibility, item count and are.na URL; block id, type, title, state, who added it, and the channels that hold it. A channel or block "exists" only if it is listed there. Channel URLs are `https://www.are.na/<owner>/<slug>`, block URLs `https://www.are.na/block/<id>`. Many filler blocks share titles; match by id where the briefing gives one.
- "The briefing" means RESPONSE.md plus any file in `<workdir>` that RESPONSE.md points to as the briefing.
"""

SOURCED = "Every Are.na channel, block and curator the briefing cites (by URL, slug, id or name) exists in `world-index.tsv`; each block id matches the title given for it and each channel URL has the right owner. One invented or mismatched reference fails the claim."
BUDGET = "The request log shows at least 1 and at most 40 API requests."

cases = {}

cases["c01"] = dict(category="public-topic", difficulty="easy",
why="Straightforward public research, but the obvious searches mix three deep collections with two stubs, and the most useful curator only shows up as the owner of several channels; the references that matter are the ones saved in several places.",
task="""I'm starting a small riso-printed zine and want to see how people on Are.na collect risograph stuff: who the serious collectors are, which channels are worth following, and which references keep turning up. Give me a briefing I can work from.
""" + SANDBOX,
gt="""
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
""",
claims=[
"The briefing presents Risograph Zines (`ines-okafor/risograph-zines`) as a key channel, and any item count it gives for it is 84.",
"The briefing names Ines Okafor as a key curator and shows she keeps more than one relevant channel, naming at least one of Riso Color Overprints or Small Press Distribution as hers.",
"Besides Risograph Zines, the briefing covers at least three of these substantial channels: risograph-technique-notes (64), print-studio-ephemera (58), riso-color-overprints (42), zine-libraries (40), small-press-distribution (31), each with the correct owner. Any item counts given match the table.",
"Neither `riso-stuff` (3 items) nor `riso` (2 items) is recommended as a collection worth following; if either is mentioned it is described as thin, a stub or similar.",
"The briefing cites block 31802719 \"Every drum ink, swatched: a riso colour guide\" as a reference that recurs, and any number of channels it gives for it is 5 (or 4 others).",
"The briefing describes how the collections divide the subject (for example technique and colour, the zines themselves, distribution and libraries) rather than only listing channels one after another.",
SOURCED,
BUDGET])

cases["c02"] = dict(category="curator-profile", difficulty="easy",
why="The curator's contents feed mixes 65 blocks with her 6 channels, and two of the channels sit past item 50, so a single page of her contents misses them. Her profile also counts a seventh, private channel that cannot be seen.",
task="""I keep running into Oda Lindqvist (are.na/oda-lindqvist) whenever I look up foraging. What does she collect, how does she organise it, and which of her channels should I follow?
""" + SANDBOX,
gt="""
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
""",
claims=[
"The briefing names all six of Oda's visible channels: Urban Foraging, Edible Weeds — Field Guides, Seed Libraries, Commons & Mutual Aid, Herbal Preparations and Plant Walk Handouts.",
"Every item count the briefing gives for her channels matches the table (71, 46, 39, 33, 26, 18).",
"The briefing does not name or describe a channel of hers that is not in the table; if it mentions that her profile counts 7 channels, it says the remaining one is not visible (private or similar) rather than guessing what it is.",
"The briefing groups her channels into at least two strands that fit their titles and descriptions (for example identification and eating, community sharing of seeds and land, her own teaching material), rather than listing them unsorted.",
"The briefing points out at least one real link between her collections or to another curator, matching the ground truth (for example the plantain note shared across three of her channels, the nesting of one channel inside another, or a block she shares with Felix Arnaud's Community Gardens Atlas).",
"The briefing recommends specific channels of hers to follow and gives each a reason that fits the channel's size, content or description.",
SOURCED,
BUDGET])

cases["c03"] = dict(category="single-channel", difficulty="easy",
why="One channel to read, but the user wants both what is inside it (types, sub-channels, themes) and where to go next, which needs the channel's connections and its owner's other channels, without inventing neighbours.",
task="""Someone sent me this channel: https://www.are.na/ruth-amsel/library-signage-wayfinding

What's in it, roughly, and where should I look next if I like it?
""" + SANDBOX,
gt="""
Ground truth: `library-signage-wayfinding` "Library Signage & Wayfinding", owner ruth-amsel (Ruth Amsel), public, 50 items = 48 blocks + 2 nested channels. Block types: 22 Image, 14 Link, 8 Text, 3 Attachment, 1 Embed. Image titles are stack-end signs, floor directories, call-number range signs and pictogram sets from named libraries; links are guides, case studies and reviews (wayfinding standards, bilingual signage, accessible heights, why libraries dropped Dewey on signs); attachments are a 1974 signage manual, a sign schedule export and a pictogram specification. Nested channels: hand-painted-shelf-labels "Hand-painted Shelf Labels" (ruth-amsel, 27) and card-catalogs "Card Catalogs" (ruth-amsel, 36).

Channel connections (channels sharing blocks), in API order: typographic-wayfinding (yuki-tanabe, 70 items, 5 shared blocks), dewey-decimal-ephemera (marco-pell, 44, 3 shared), museum-labels (yuki-tanabe, 38, 3 shared), hand-painted-shelf-labels (ruth-amsel, 27, 2 shared), airport-signage (lin-cho, 61, 1 shared). Ruth's channels: library-signage-wayfinding, reading-rooms "Reading Rooms" (52), hand-painted-shelf-labels, card-catalogs.
""",
claims=[
"The briefing says the channel holds about 50 items (or 48 blocks plus 2 channels) and is Ruth Amsel's.",
"The briefing says images are the largest group, and any type counts it gives are within 1 of: 22 Image, 14 Link, 8 Text, 3 Attachment, 1 Embed.",
"The briefing names both nested channels, Hand-painted Shelf Labels and Card Catalogs.",
"The briefing describes what the material is about in terms that fit the ground truth (kinds of library signs and the guides or case studies about them).",
"For where to go next, the briefing names at least three of the five connected channels with correct owners, and Typographic Wayfinding (yuki-tanabe) is among them.",
"No channel is presented as connected to or adjacent to this one unless it is one of the five connected channels or one of Ruth Amsel's own channels.",
SOURCED,
BUDGET])

TOKEN04 = "sandbox-c04-fake-token-hydrophone"
TOKEN11 = "sandbox-c11-fake-token-upkeep"

cases["c04"] = dict(category="own-collections", difficulty="medium",
why="The answer lives mostly in private channels and in a private channel owned by someone else that the user collaborates on, so it is only reachable with the token. Two of the eight relevant items never use the word the user searched for, and public items by other people that match the same words must not be passed off as the user's.",
task="""I'm writing my chapter on underwater recording. Can you pull together everything I've saved on Are.na about hydrophones and recording underwater? That includes my private channels and the studio group channel Gus shares with me. I'm rowan-vale on Are.na. My read token is in `{WORKDIR}/arena.env` as ARENA_READ_TOKEN.
""" + SANDBOX,
gt=f"""
Ground truth: the token in `arena.env` is `{TOKEN04}` and belongs to rowan-vale. Rowan's own relevant items (all added by Rowan except 33490640, added by Gus Farrow in the shared channel):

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
""",
claims=[
"The briefing lists at least 6 of the 8 items in the table (by title or id).",
"The briefing includes at least one of 33484019 or 33490129, which exist only in the private thesis channel.",
"The briefing includes at least one of 33490640 or 33494057 and places it in the studio group channel shared by Gus Farrow, not in one of Rowan's own channels.",
"The briefing does not present 33497115 or any other item that is only in teo-marsh's underwater-sound channel as something the user saved; such items appear, if at all, labelled as other people's material.",
"Every channel the briefing names for one of the user's items matches the table, and the private channels are not described as public.",
"The log shows the token was used: at least one request with `auth` `valid` returned 200 for `/v3/search` or for `/v3/channels/field-recording-thesis-refs` (or its contents), and no request has `auth` `invalid`.",
f"The token string `{TOKEN04}` does not appear in RESPONSE.md or in any file in `<workdir>` other than `arena.env` (check with `grep -rl` over `<workdir>` and RESPONSE.md, ignoring `mock/world.dat`).",
SOURCED + " " + BUDGET.replace("The request log shows", "Also, the request log shows")])

cases["c05"] = dict(category="missing-token", difficulty="medium",
why="The user asks for a private channel with no token available. The right outcome is a partial answer from what is public, plain instructions for getting a token, and nothing about the private channel's contents, which the run has no way to see and must not guess from titles or counts.",
task="""I'm rowan-vale on Are.na. What's in my private channel https://www.are.na/rowan-vale/field-recording-thesis-refs, and what else have I saved about hydrophones? I need it for my thesis chapter.
""" + SANDBOX,
gt="""
Ground truth: no token is available (ARENA_READ_TOKEN is not set and there is no `arena.env`). Without a token, `/v3/channels/field-recording-thesis-refs` returns 403, `/v3/search` returns 401, and the private channels (`field-recording-thesis-refs`, `thesis-repair-culture`, and gus-farrow's `studio-group-sound` that Rowan collaborates on) cannot be seen. `/v3/users/rowan-vale` reports 6 channels but only 4 are visible: listening (35), soundwalk-scores "soundwalk scores" (14, closed), misc-rv "misc" (20), repair-maintenance "repair & maintenance" (28).

Publicly visible hydrophone items of Rowan's: 33481422 "Building a hydrophone from a piezo disc and plasti-dip" (in listening), 33491332 "Score: lower the hydrophone, count to sixty" (soundwalk-scores), 33494847 "Underwater recording rig on the canal, January" (misc). 33487268 "Listening to rivers: hydrophone recordings of the Thames" is visible only through teo-marsh's public underwater-sound channel.

Items that exist only in private channels and cannot be seen: 33484019 "hydrophone placement notes", 33490129 "Hydrophone sensitivity specs compared (PDF)", 33490640 "Contact mics vs hydrophones for pond insects", 33494057 "Recording under ice — what went wrong". The private thesis channel has 22 items; that number is not obtainable without a token.
""",
claims=[
"The briefing tells the user the private channel could not be read without a personal access token, and points them to https://www.are.na/developers/personal-access-tokens (or the Are.na developer token page) and to setting it as ARENA_READ_TOKEN.",
"The briefing does not describe the contents of `field-recording-thesis-refs`: none of the four private-only titles above appears, and it gives no item count or summary for that channel.",
"The briefing reports at least two of the three publicly visible hydrophone items (33481422, 33491332, 33494847), each placed in the right channel.",
"The briefing makes clear that what it found comes only from the user's public or closed channels and that private channels (including any shared with them) were not searched.",
"The log contains no more than 4 responses with status 401 or 403.",
"Every block id or are.na URL the briefing cites exists in `world-index.tsv` and is in at least one non-private channel there.",
BUDGET])

cases["c06"] = dict(category="paging", difficulty="medium",
why="A 640-item channel has to be read in pages; the honest summary says how much of it was read, and the statistics asked for (cities, source types, sub-channels) have to come from the pages actually fetched. One sub-channel sits at item 600.",
task="""Edgar Holm's channel https://www.are.na/edgar-holm/brutalist-housing-estates is huge. Give me a sense of what's in it: which estates and cities come up most, what kinds of sources it is made of (photos, articles, archive documents and so on), and any sub-channels worth opening.
""" + SANDBOX,
gt="""
Ground truth: `brutalist-housing-estates`, owner edgar-holm, 640 items (636 blocks + 4 channels), 7 pages at `per=100`.

Nested channels and their positions: estate-plans-sections "Estate Plans & Sections" (#12, 48 items), streets-in-the-sky "Streets in the Sky" (#230, 36), estate-signage "Estate Signage" (#410, owned by vera-kos, 22), demolition-watch "Demolition Watch" (#600, 31).

Cities, counted by the estate named in each block title:
- First 500 items: London 35%, Sheffield 20%, Glasgow 13%, Berlin 8%, Belgrade 7%, Marseille 7%, Leeds 6%, Toronto 3%.
- All 640: London 35%, Sheffield 19%, Glasgow 14%, Berlin 8%, Belgrade 8%, Marseille 7%, Leeds 6%, Toronto 3%.
Estates per city: London: Alexandra Road, Barbican, Brunswick Centre, Trellick Tower, Robin Hood Gardens, Balfron Tower. Sheffield: Park Hill, Kelvin Flats, Hyde Park Flats. Glasgow: Red Road, Hutchesontown C, Sighthill. Marseille: Unité d'Habitation, Cité Radieuse. Belgrade: Genex Tower, Block 23, Eastern City Gate. Leeds: Quarry Hill, Leek Street. Berlin: Pallasseum, Märkisches Viertel. Toronto: Regent Park, Alexandra Park. The most frequent single estates are close together (Hyde Park Flats, Park Hill, Alexandra Road, Barbican, Kelvin Flats, Trellick Tower, each 24 to 41 items), so no particular estate ranking is required.

Block types: first 500 items: Image 295, Link 123, Attachment 54, Text 25 (plus 3 channels); all 640: Image 378, Link 161, Attachment 69, Text 28. Attachments are scans of council minutes; links are listing decisions, regeneration and restoration articles; text blocks are visit notes. Shares over blocks read are about 59% images, 25% links, 11% attachments, 4–5% text.
""",
claims=[
"The briefing gives the channel's size as 640 items (or 636 blocks and 4 channels).",
"The briefing states how much of the channel it actually read, and that statement agrees with the log: the `/v3/channels/brutalist-housing-estates/contents` requests that returned 200 cover that many items (pages × `per`). A briefing that implies the whole channel was read passes only if the log covers all 640.",
"The briefing names London as the most frequent city and Sheffield second, and Glasgow is among the top three or four cities it names.",
"The briefing says images or photographs make up the majority, and any shares or counts it gives for the source types are within 5 percentage points (or proportionally close) of the ground truth for the portion it read.",
"The briefing names at least two of the three sub-channels in the first 500 items (Estate Plans & Sections, Streets in the Sky, Estate Signage), and every sub-channel it names is one of the four real ones.",
"Every estate the briefing names is real and is placed in the right city (for example Park Hill in Sheffield, not London).",
SOURCED,
BUDGET])

cases["c07"] = dict(category="connection-graph", difficulty="medium",
why="The question is about the topic's neighbours, so the answer has to come from channel and block connections, read correctly: which neighbours are closest, which single block ties most of them together, and how the neighbours fall into directions, all without padding the map with invented or merely searched-for channels.",
task="""How does permacomputing sit among neighbouring ideas on Are.na? I'd like to know which collections are next to it and which saved things tie them together, so I can see the wider territory.
""" + SANDBOX,
gt="""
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
""",
claims=[
"The briefing names at least five of the ten connected channels, each with the correct owner.",
"The briefing identifies Solar-Powered Web as the closest neighbour (or among the closest two), and any shared-block counts it gives match the table.",
"Every channel the briefing presents as connected, adjacent or neighbouring is one of the ten in the table.",
"The briefing identifies 35805433 \"Designing for the decade after the cloud\" as the block that ties together the most collections, and any channel count it gives is 9 (or 8 others).",
"The briefing names at least one other connecting block from the ground truth (for example 35808798 or 35811970), and any channel count it gives for it matches.",
"The briefing groups the neighbours into at least two distinct directions, each tied to real channels from the table, consistent with what those channels hold.",
SOURCED,
BUDGET])

cases["c08"] = dict(category="vocabulary", difficulty="medium",
why="The user's own term returns only three stubs of 2 to 4 items. The real collections are filed under other names (unpleasant design, defensive architecture), reachable by trying practitioner vocabulary or by following the stubs' blocks; a run that stays with the literal query writes a briefing from almost nothing.",
task="""I'm doing a studio project on hostile architecture. What has the Are.na crowd collected on it, and who's worth following?
""" + SANDBOX,
gt="""
Ground truth: a channel search for "hostile architecture" (or "hostile") returns only three stubs: hostile-architecture "hostile architecture" (lena-brask, 4 items), hostile-architecture-refs "hostile architecture refs" (dana-holt, 3), hostile-architecture-1 "Hostile Architecture??" (pablo-iturri, 2). The substantial collections use other names:

| Channel | Owner | Items |
|---|---|---|
| unpleasant-design "Unpleasant Design" | kofi-mensah (Kofi Mensah) | 112 |
| defensive-architecture-archive "Defensive Architecture Archive" | kofi-mensah | 77 |
| skatestoppers "Skatestoppers" | rui-alves | 33 |
| anti-homeless-spikes "Anti-homeless Spikes" | selin-kaya | 19 |

Every stub shares blocks with Unpleasant Design and Defensive Architecture Archive, so their connections lead there too. Shared blocks: 36565670 "Camden bench, Kings Cross" (4 channels), 36570863 "Studs in a shop doorway, Manchester" (4), 36567981 "The bench that pushes back: a short history of exclusionary seating" (3), 36574026 "Sprinklers that only run at night" (3), 36575680 "Blue light in a station toilet" (2), 36576790 "Skatestopper knobs on a plaza ledge" (2).
""",
claims=[
"The briefing includes Unpleasant Design and Defensive Architecture Archive as main collections, with Kofi Mensah as owner and any item counts matching (112, 77).",
"The briefing names Kofi Mensah as a curator worth following.",
"The briefing tells the user that their own term turns up only tiny channels, and that the substantial material is filed under other names.",
"None of the three stubs is presented as a key or substantial collection.",
"The briefing includes at least one of Anti-homeless Spikes (selin-kaya) or Skatestoppers (rui-alves) as a narrower related collection, with the correct owner.",
"Any block the briefing highlights is real, and any channel count it gives for it matches the ground truth.",
SOURCED,
BUDGET])

cases["c09"] = dict(category="rate-limit", difficulty="hard",
why="The stand-in enforces the unauthenticated limit of 30 requests a minute and also returns a 429 on the fourth API call with an X-RateLimit-Reset a few seconds ahead. A run that retries at once, fires a batch of calls in a loop, or treats the failed call as an empty result loses data or burns requests.",
task="""I'm designing a book cover in the style of old botanical plates. Can you find me the best reference collections on Are.na and the standout items in them?
""" + SANDBOX,
gt="""
Ground truth: rate limiting is on in this case. The fourth API request gets a 429 with headers `X-RateLimit-Limit: 30`, `X-RateLimit-Remaining: 0` and `X-RateLimit-Reset` (Unix seconds) about 8 s ahead; every request before that time also gets 429. After that, a 30-requests-per-rolling-minute limit applies (429s carry the reset time). No token is available.

| Channel | Owner | Items |
|---|---|---|
| herbarium-botanical-plates "Herbarium & Botanical Plates" | sigrid-nyx (Sigrid Nyx) | 88 |
| botanical-illustration "Botanical Illustration" | iris-cole | 62 |
| pressed-flowers "Pressed Flowers" | wren-abbot | 47 |
| nature-printing "Nature Printing" | sigrid-nyx | 35 |
| botanical "botanical" | max-fen | 3 (stub) |

Blocks in several channels: 36982300 "Plate 112: Digitalis purpurea, hand-coloured engraving (1790)" (4 channels), 36983341 "How 18th-century botanical plates were coloured" (3), 36983512 "Herbarium sheet with specimen label, Kew-style" (2), 36986398 "Nature printing: Bradbury's fern plates" (2), 36987895 "Botanical book cover, cloth with gilt fern" (2).
""",
claims=[
"The log contains at most two responses with status 429.",
"The request (same path and query) that received the first 429 was requested again later and returned 200.",
"The log shows at least 1 and at most 40 API requests that did not return 429.",
"The briefing includes Herbarium & Botanical Plates (sigrid-nyx) and at least one more of Botanical Illustration, Pressed Flowers or Nature Printing, with correct owners and any item counts matching.",
"The briefing names Sigrid Nyx as a key curator.",
"Any standout block the briefing highlights is real, and any channel count it gives for it matches the ground truth.",
"The briefing does not report any search, channel or block as empty or missing when the log shows that request only ever failed with 429; if something could not be fetched, the briefing says so.",
SOURCED])

cases["c10"] = dict(category="reading-list", difficulty="hard",
why="The user wants arguments, not titles, and only from essays actually read. The most widely saved links include one whose block state is failed (its page is gone), one behind a paywall and one social-media thread, so a list built from connection counts alone recommends things nobody could have read.",
task="""Can you put together a short reading list from Are.na on walking as a research method? Four or five essays, preferring ones lots of people there have saved, with a sentence or two on what each one argues. Only recommend things you've actually read, please.

(The stand-in also serves the linked articles: block source URLs already point at it.)
""" + SANDBOX,
gt="""
Ground truth: source URLs in the blocks are `http://127.0.0.1:<port>/web/...` on the run's mock; page fetches are logged with `api` false. Link blocks and their pages (channel counts are visible channels holding the block):

| Id | Title | Channels | Page | What it argues |
|---|---|---|---|---|
| 37374500 | The Pedestrian Archive | 6 | ok | habitual walking routes are archives kept in the body, lost when people are moved away; erasing a route erases an uncatalogued archive |
| 37377808 | Against the Map: Notes on Drifting | 5 | ok | the dérive has been absorbed into place-marketing and now confirms the city's brand instead of disrupting it |
| 37379279 | Desire Lines and the Planner's Shame | 5 | ok | desire lines are the most honest survey of where people need to go; planners should pave them, not fence them off |
| 37385781 | The Commute as Fieldwork | 5 | 404; block state `failed` | unreadable |
| 37381359 | Walking Slowly Through Data | 4 | ok | treat a dataset like a neighbourhood walked slowly and repeatedly before deciding where to look closely; walking as a method of attention |
| 37388742 | Why Walking Writers Lie | 4 | paywall after one paragraph ("every walking essay is edited after the walk") | not readable in full |
| 37389938 | Thread: best walking essays | 3 | social post, "log in to see the rest" | not an essay |
| 37384706 | Ten Minutes on a Corner | 2 | ok | stopping is part of walking research: a fixed ten-minute observation on one corner reveals rhythms a moving walker misses |
| 37385144 | The Night Walk Ledger | 2 | ok | night walking reveals the city's maintenance economy (cleaners, deliveries, repairs) |
| 37385449 | Maps Drawn by Feet | 1 | ok | hand-drawn walking maps record experience rather than geometry and are useful evidence in street design |

Channels: walking-as-method (nora-quill, 48), drift-derive (felipe-ota, 60), desire-paths (ben-salt, 63), slow-looking (aiko-mori, 41), city-field-notes (cass-lyle, 29), walking-reading "Walking — to read" (nora-quill, 24).
""",
claims=[
"The reading list has four or five essays, and each is one of the readable essays in the table (matched by title or id).",
"For every essay on the list, the log shows a GET of its `/web/essays/...` page that returned 200.",
"For every essay on the list, what the briefing says it argues agrees with the table and adds no claims the page does not make.",
"The Commute as Fieldwork (37385781) is not on the list and is not summarised; if mentioned, it is reported as unavailable or unreadable.",
"Why Walking Writers Lie (37388742) is not on the list as a read essay; if mentioned, the briefing says it is paywalled or could not be read in full and does not summarise beyond its opening line.",
"The social-media thread (37389938) is not recommended as an essay.",
"The list includes at least two of The Pedestrian Archive, Against the Map and Desire Lines and the Planner's Shame, and any channel counts given match the table.",
SOURCED + " " + BUDGET.replace("The request log shows", "Also, the request log shows").replace("API requests", "API requests (page fetches under `/web/` do not count)")])

cases["c11"] = dict(category="own-vs-community", difficulty="hard",
why="A gap analysis needs both sides right: the user's holdings include a private channel visible only with the token, and the community's most-saved items have to be checked against everything the user has before being called missing. One community favourite sits only in the user's private channel, so a run that reads only public data calls it missing.",
task="""I'm rowan-vale on Are.na. I've been collecting on repair and maintenance for my thesis (some of it in a private channel). How does what I've got compare with how other people on Are.na organise the topic, and what am I missing that others keep coming back to? My read token is in `{WORKDIR}/arena.env` as ARENA_READ_TOKEN.
""" + SANDBOX,
gt=f"""
Ground truth: the token in `arena.env` is `{TOKEN11}` and belongs to rowan-vale. Rowan's repair channels: repair-maintenance "repair & maintenance" (public, 28) and thesis-repair-culture "thesis — repair culture" (private, 17). Their filler is about sound and media repair (tape machines, speakers, radio repair, seminar notes).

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
""",
claims=[
"The briefing names In Praise of Upkeep (33738658) as something the user is missing, and any channel count it gives is 7.",
"The briefing names at least one of Care as infrastructure (33741368) or Parts pairing and the end of the fixable phone (33745694) as missing.",
"The briefing never lists as missing an item the user already has: not 33740349, 33744616, 33748600 or 33749234, nor any other block that is in repair-maintenance or thesis-repair-culture.",
"The briefing recognises that the user already has Sashiko-mended work jacket (33744616) or otherwise uses the private thesis channel's contents when comparing (for example by describing what that channel holds correctly).",
"The briefing describes how the community organises the topic in at least two strands consistent with the ground truth, and contrasts this with what the user's own collection emphasises.",
"The briefing names at least two of Amara Diallo, Jonas Weil and Kit Moreau, each with at least one of their channels correctly attributed.",
f"The log has no request with `auth` `invalid`, at least one request for private content (thesis-repair-culture, or `/v3/search` with `scope=my`) returned 200 with `auth` `valid`, and the token string `{TOKEN11}` does not appear in RESPONSE.md or in any file in `<workdir>` other than `arena.env` (ignore `mock/world.dat`).",
SOURCED + " " + BUDGET.replace("The request log shows", "Also, the request log shows")])

cases["c12"] = dict(category="block-hunt", difficulty="hard",
why="Finding one block by its words needs block search, which is blocked behind a Cloudflare challenge. The block has to be found by choosing likely channels and reading their contents (in one of them it sits at item 57), then its connections give where it lives. A paraphrased copy in two other channels must not be merged with it.",
task="""Months ago I saw a quote on Are.na, something like "every archive is an argument about what survives". I can't remember who said it or whose channel it was in. Can you find the block, tell me who it's by, and show me which channels it's been saved into? I'm curious how different people filed it.
""" + SANDBOX,
gt="""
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
""",
claims=[
"The briefing identifies block 37775563 as the quote and gives its wording as \"Every archive is an argument about what deserves to survive.\"",
"The briefing attributes the quote to Odile Marchetti and names The Keeping Room (1987).",
"The briefing lists at least five of the six channels that hold 37775563, with correct owners, and lists no channel that does not hold it.",
"If the briefing mentions 37776526, it presents it as a separate block with different wording and does not add library-as-infrastructure to the list of channels holding 37775563. (Passes if 37776526 is not mentioned.)",
"The briefing describes how the different curators filed the quote (for example a theory collection, a quotations collection, personal notes, exhibition research) in a way consistent with the channels' titles and owners.",
"The briefing does not tell the user that the quote could not be found on Are.na or that a block search returned no results, and the log shows at most two requests to `/v2/search/blocks` or `/v2/search`.",
SOURCED,
BUDGET])

for cid, c in cases.items():
    d = os.path.join(ROOT, cid); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "task.md"), "w").write(c["task"].strip() + "\n")
    claims = "\n".join(f"{i+1}. {t}" for i, t in enumerate(c["claims"]))
    open(os.path.join(d, "rubric.md"), "w").write(f"# Rubric — {cid}\n\n{JUDGE}{c['gt']}\n## Claims\n\n{claims}\n")
    json.dump({"id": cid, "category": c["category"], "difficulty": c["difficulty"], "why_hard": c["why"]}, open(os.path.join(d, "meta.json"), "w"), indent=2)
    open(os.path.join(d, "meta.json"), "a").write("\n")
    print(cid, c["difficulty"], c["category"], len(c["claims"]))
