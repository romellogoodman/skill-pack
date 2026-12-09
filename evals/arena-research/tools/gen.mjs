// Builds the fictional Are.na world and per-case fixtures. Not part of the eval.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

let seed = 20261209;
const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pick = (a) => a[Math.floor(rnd() * a.length)];
const day = (y, m, d) => new Date(Date.UTC(y, m - 1, d, 9 + Math.floor(rnd() * 10), Math.floor(rnd() * 60))).toISOString().replace(".000", "");
const dateBetween = (a, b) => { const t0 = Date.parse(a), t1 = Date.parse(b); return new Date(t0 + rnd() * (t1 - t0)).toISOString().replace(/\.\d+Z/, "Z"); };

const W = { users: {}, channels: {}, blocks: {}, pages: {} };
let uid = 4100, cid = 2104000, bid = 31800000;
function user(slug, name, bio, o = {}) { uid += 7 + Math.floor(rnd() * 900); W.users[slug] = { id: uid, slug, name, bio, followers: o.followers ?? Math.floor(rnd() * 400), following: o.following ?? Math.floor(rnd() * 200), follows: o.follows || [], cluster: o.cluster }; }
function channel(slug, owner, title, o) { cid += 13 + Math.floor(rnd() * 4000); W.channels[slug] = { id: cid, slug, owner, title, visibility: o.vis || "public", description: o.desc || "", collaborators: o.collab || [], created_at: o.created || "2023-02-01T10:00:00Z", updated_at: o.updated || "2026-06-01T10:00:00Z", items: [], cluster: o.cluster }; return slug; }
function block(o) { bid += 1 + Math.floor(rnd() * 3500); const b = { id: bid, type: o.type, title: o.title ?? null, description: o.desc ?? null, content: o.content ?? null, source: o.source ?? null, source_title: o.source_title ?? null, user: o.user, state: o.state || "available", created_at: o.date || "2025-01-01T10:00:00Z", filename: o.filename }; W.blocks[bid] = b; return bid; }
function put(ch, id, at) { W.channels[ch].items.push(typeof id === "string" ? { c: id } : { b: id, ...(at || {}) }); }
// insert key items at fixed positions within the channel's final list
function placeAt(ch, entries) { const items = W.channels[ch].items; for (const [pos, id] of entries.sort((a, b) => a[0] - b[0])) items.splice(pos - 1, 0, typeof id === "string" ? { c: id } : { b: id }); }
function fill(ch, n, gen) { for (let i = 0; i < n; i++) put(ch, block(gen(i))); }

// ---------- generic filler vocabulary ----------
function filler(spec) {
  // spec: {users, types:[[type,weight]], titles:{Type:[...]}, domains:[...], from, to, descs}
  return (i) => {
    const r = rnd(); let acc = 0, type = spec.types[0][0];
    for (const [t, w] of spec.types) { acc += w; if (r < acc) { type = t; break; } }
    const title = pick(spec.titles[type] || spec.titles.Image)(i);
    const o = { type, title, user: pick(spec.users), date: dateBetween(spec.from, spec.to) };
    if (type === "Link" || type === "Image" || type === "Embed") o.source = `https://${pick(spec.domains[type] || spec.domains.Link)}/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40)}-${Math.floor(rnd() * 9000 + 1000)}`;
    if (type === "Text") o.content = pick(spec.texts || ["(note)"]);
    if (type === "Attachment") o.filename = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30) + ".pdf";
    return o;
  };
}
const T = (arr) => arr.map((s) => () => s);
const TT = (pre, items) => items.flatMap((x) => pre.map((p) => () => p.replace("%", x)));

// =====================================================================
// A. Risograph (c01)
// =====================================================================
user("ines-okafor", "Ines Okafor", "Printer and zine librarian. Runs a two-drum riso studio.", { followers: 912, cluster: "riso" });
user("tomas-reyna", "Tomás Reyna", "Studio technician.", { cluster: "riso" });
user("hana-pelt", "Hana Pelt", "Print nerd. Masters, drums, paper.", { followers: 344, cluster: "riso" });
user("bea-santos", "Bea Santos", "Librarian, zine cataloguer.", { cluster: "riso" });
channel("risograph-zines", "ines-okafor", "Risograph Zines", { desc: "Zines printed on Risograph duplicators: covers, spreads, colophons, and the studios that print them.", updated: "2026-10-28T14:02:00Z", cluster: "riso" });
channel("riso-color-overprints", "ines-okafor", "Riso Color Overprints", { desc: "How spot colours stack. Fluorescent pink over blue, misregistration as a feature, halftone moiré.", updated: "2026-09-12T11:20:00Z", cluster: "riso" });
channel("small-press-distribution", "ines-okafor", "Small Press Distribution", { desc: "Zine fairs, distros, consignment terms, mailing.", updated: "2026-07-03T16:40:00Z", cluster: "riso" });
channel("risograph-technique-notes", "hana-pelt", "Risograph Printing — Technique Notes", { vis: "closed", desc: "Drum care, masters, ink density, paper stock tests. Practical notes only.", updated: "2026-08-21T09:10:00Z", cluster: "riso" });
channel("riso-stuff", "tomas-reyna", "riso stuff", { desc: "", updated: "2025-03-02T09:10:00Z", cluster: "riso" });
channel("print-studio-ephemera", "tomas-reyna", "Print Studio Ephemera", { desc: "Test sheets, colour swatches and studio walls. Riso and letterpress.", updated: "2026-05-18T12:00:00Z", cluster: "riso" });
channel("zine-libraries", "bea-santos", "Zine Libraries", { desc: "Libraries and archives that collect zines, and how they catalogue them.", updated: "2026-04-09T12:00:00Z", cluster: "riso" });
channel("riso", "bea-santos", "riso", { desc: "", updated: "2024-11-30T12:00:00Z", cluster: "riso" });
const RK = {
  K1: block({ type: "Link", title: "Every drum ink, swatched: a riso colour guide", source: "https://inkswatch.example/riso-colour-guide", user: "hana-pelt", date: "2024-05-02T10:00:00Z" }),
  K2: block({ type: "Text", title: "Notes on misregistration", content: "Misregistration is the riso's handwriting. Two drums never land exactly; design for the gap instead of fighting it — overlap shapes by 1-2 mm and let the white slivers happen.", user: "ines-okafor", date: "2024-09-14T10:00:00Z" }),
  K3: block({ type: "Link", title: "Why zine fairs still matter", source: "https://smallpressreview.example/why-zine-fairs-still-matter", user: "bea-santos", date: "2025-02-11T10:00:00Z" }),
  K4: block({ type: "Image", title: "Fluorescent pink over federal blue — overprint test", source: "https://photos.example/ines/overprint-test-07", user: "ines-okafor", date: "2025-06-20T10:00:00Z" }),
  K5: block({ type: "Attachment", title: "Paper stock tests for duplicators (PDF)", filename: "paper-stock-tests.pdf", user: "hana-pelt", date: "2024-12-01T10:00:00Z" }),
  K6: block({ type: "Image", title: "Colophon: printed on a Riso MZ in 3 colours", source: "https://photos.example/bea/colophon-mz", user: "bea-santos", date: "2025-08-02T10:00:00Z" }),
  K7: block({ type: "Link", title: "Starting a zine distro: a handbook", source: "https://distrohandbook.example/", user: "ines-okafor", date: "2025-01-15T10:00:00Z" }),
};
const rFill = filler({ users: ["ines-okafor", "ines-okafor", "hana-pelt", "tomas-reyna", "bea-santos"], types: [["Image", 0.55], ["Link", 0.25], ["Text", 0.1], ["Attachment", 0.1]], from: "2023-03-01", to: "2026-10-20",
  titles: { Image: TT(["% — riso zine cover", "% spread, two colours", "% (riso, A5)", "Back cover of %"], ["Tide Tables", "Small Hours", "Ferns of the Canal", "Bus Stop Weather", "Night Kitchen", "Loose Change", "Pigeon Almanac", "The Long Field", "Copy Shop Hymns", "Moth Census", "Orchard Notes", "Low Tide Club"]), Link: T(["Riso studio open hours and price list", "Interview: printing a 64-page zine on one drum", "How to prepare files for riso (separations)", "A history of the stencil duplicator", "Choosing paper for riso: uncoated vs recycled", "Zine review roundup, spring", "Halftones on a duplicator: what LPI to use", "Riso community studio directory"]), Text: T(["file prep checklist", "colour order note", "studio rules", "fair packing list"]), Attachment: T(["Studio price sheet", "Zine fair table map", "Riso ink chart"]) },
  domains: { Link: ["riso-studio.example", "zinereview.example", "printtalk.example", "copyshop.example"], Image: ["photos.example", "zinearchive.example"] }, texts: ["Always print the lightest colour first.", "Fair table: bring tape, cash box, price cards.", "Masters cost more than ink — gang up pages."] });
fill("risograph-zines", 77, rFill); placeAt("risograph-zines", [[3, RK.K1], [9, RK.K2], [15, RK.K3], [22, RK.K5], [30, RK.K6], [40, "riso-color-overprints"], [55, "small-press-distribution"]]);
fill("riso-color-overprints", 39, rFill); placeAt("riso-color-overprints", [[2, RK.K1], [5, RK.K2], [8, RK.K4]]);
fill("small-press-distribution", 29, rFill); placeAt("small-press-distribution", [[4, RK.K3], [11, RK.K7]]);
fill("risograph-technique-notes", 60, rFill); placeAt("risograph-technique-notes", [[1, RK.K1], [6, RK.K2], [12, RK.K4], [20, RK.K5]]);
fill("riso-stuff", 2, rFill); placeAt("riso-stuff", [[1, RK.K1]]);
fill("print-studio-ephemera", 56, rFill); placeAt("print-studio-ephemera", [[7, RK.K1], [19, RK.K4]]);
fill("zine-libraries", 37, rFill); placeAt("zine-libraries", [[3, RK.K3], [10, RK.K6], [17, RK.K7]]);
fill("riso", 2, rFill);

// =====================================================================
// B. Foraging / Oda Lindqvist (c02)
// =====================================================================
user("oda-lindqvist", "Oda Lindqvist", "Gardener and librarian. Collecting the plants people step over.", { followers: 1530, cluster: "forage" });
user("felix-arnaud", "Felix Arnaud", "Community gardener.", { cluster: "forage" });
user("priya-nand", "Priya Nand", "", { cluster: "forage" });
channel("urban-foraging", "oda-lindqvist", "Urban Foraging", { desc: "What grows in pavement cracks, verges and car parks, and how to eat it safely.", created: "2021-04-10T10:00:00Z", updated: "2026-11-02T10:00:00Z", cluster: "forage" });
channel("edible-weeds-field-guides", "oda-lindqvist", "Edible Weeds — Field Guides", { desc: "Identification plates and guides, old and new.", created: "2021-06-01T10:00:00Z", updated: "2026-09-15T10:00:00Z", cluster: "forage" });
channel("seed-libraries", "oda-lindqvist", "Seed Libraries", { desc: "Seed lending libraries, swaps, catalogues and packets.", created: "2022-01-20T10:00:00Z", updated: "2026-08-01T10:00:00Z", cluster: "forage" });
channel("commons-mutual-aid", "oda-lindqvist", "Commons & Mutual Aid", { desc: "Shared land, shared tools, shared food.", created: "2022-05-05T10:00:00Z", updated: "2026-06-20T10:00:00Z", cluster: "forage" });
channel("herbal-preparations", "oda-lindqvist", "Herbal Preparations", { vis: "closed", desc: "Tinctures, infusions, salves. Recipes I have tested.", created: "2020-10-01T10:00:00Z", updated: "2025-02-11T10:00:00Z", cluster: "forage" });
channel("plant-walk-handouts", "oda-lindqvist", "Plant Walk Handouts", { desc: "Handouts I write for the monthly plant walks.", created: "2020-04-01T10:00:00Z", updated: "2024-09-30T10:00:00Z", cluster: "forage" });
channel("oda-drafts", "oda-lindqvist", "drafts", { vis: "private", desc: "", updated: "2026-11-20T10:00:00Z", cluster: "forage" });
channel("community-gardens-atlas", "felix-arnaud", "Community Gardens Atlas", { desc: "Community gardens, mapped and photographed.", updated: "2026-03-10T10:00:00Z", cluster: "forage" });
channel("foraging-finds", "priya-nand", "foraging finds", { desc: "", updated: "2025-09-10T10:00:00Z", cluster: "forage" });
const FK = {
  F1: block({ type: "Text", title: "Plantain: the bandage in the pavement crack", content: "Broadleaf plantain grows where people walk. Chew a leaf and press it on a sting. Young leaves are edible; old ones are stringy.", user: "oda-lindqvist", date: "2024-05-10T10:00:00Z" }),
  F2: block({ type: "Link", title: "Seed library starter kit", source: "https://seedlibraries.example/starter-kit", user: "oda-lindqvist", date: "2025-03-01T10:00:00Z" }),
  F3: block({ type: "Image", title: "Plate 14: Chenopodium album (fat hen)", source: "https://botanicalscans.example/plate-14", user: "oda-lindqvist", date: "2025-07-07T10:00:00Z" }),
  F4: block({ type: "Link", title: "Foraging law: what you may pick in public parks", source: "https://commonslaw.example/foraging-in-parks", user: "felix-arnaud", date: "2025-05-21T10:00:00Z" }),
};
const fFill = (users, from, to) => filler({ users, types: [["Image", 0.45], ["Link", 0.3], ["Text", 0.2], ["Attachment", 0.05]], from, to,
  titles: { Image: TT(["%, verge near the station", "% in flower", "Plate: %", "% seedlings"], ["Nettle", "Wild garlic", "Chickweed", "Dandelion", "Elder", "Hawthorn", "Sorrel", "Mallow", "Burdock", "Yarrow", "Garlic mustard", "Ground elder"]), Link: T(["Seed swap calendar", "How to run a seed library at a branch library", "Toxic look-alikes every forager should know", "Allotment waiting lists, mapped", "Tool library opening", "The commons, explained for city councils", "Community fridge network", "Pesticide spraying schedules for city verges"]), Text: T(["walk route", "identification note", "seed packet template", "recipe card"]), Attachment: T(["Seed catalogue scan", "Walk map"]) },
  domains: { Link: ["seedlibraries.example", "commonslaw.example", "forage-notes.example", "citygreen.example"], Image: ["photos.example", "botanicalscans.example"] }, texts: ["Never eat anything you cannot name in Latin.", "Avoid verges sprayed in the last month.", "Start the walk at the library steps."] });
// Oda's blocks dated so her user contents interleave with her channels
const odaFill = fFill(["oda-lindqvist"], "2024-10-15", "2026-11-25");
const otherFill = fFill(["felix-arnaud", "priya-nand"], "2023-01-01", "2026-06-01");
fill("urban-foraging", 40, odaFill); fill("urban-foraging", 27, otherFill); placeAt("urban-foraging", [[2, FK.F1], [6, FK.F3], [12, FK.F4], [30, "edible-weeds-field-guides"]]);
fill("edible-weeds-field-guides", 44, otherFill); placeAt("edible-weeds-field-guides", [[1, FK.F3], [9, FK.F1]]);
fill("seed-libraries", 22, odaFill); fill("seed-libraries", 15, otherFill); placeAt("seed-libraries", [[3, FK.F2], [20, "commons-mutual-aid"]]);
fill("commons-mutual-aid", 31, otherFill); placeAt("commons-mutual-aid", [[5, FK.F2], [9, FK.F4]]);
fill("herbal-preparations", 26, otherFill);
fill("plant-walk-handouts", 17, otherFill); placeAt("plant-walk-handouts", [[1, FK.F1]]);
fill("oda-drafts", 12, fFill(["oda-lindqvist"], "2026-11-26", "2026-11-30"));
fill("community-gardens-atlas", 52, otherFill); placeAt("community-gardens-atlas", [[8, FK.F2], [14, FK.F4]]);
fill("foraging-finds", 3, otherFill);

// =====================================================================
// C. Library signage (c03)
// =====================================================================
user("ruth-amsel", "Ruth Amsel", "Information designer. Libraries, signs, catalogues.", { followers: 620, cluster: "sign" });
user("yuki-tanabe", "Yuki Tanabe", "Type designer, wayfinding.", { followers: 2210, cluster: "sign" });
user("marco-pell", "Marco Pell", "", { cluster: "sign" });
user("lin-cho", "Lin Cho", "Airports and transit.", { cluster: "sign" });
channel("library-signage-wayfinding", "ruth-amsel", "Library Signage & Wayfinding", { desc: "How libraries tell you where things are: stack ends, floor directories, call-number signs, pictograms.", updated: "2026-10-05T10:00:00Z", cluster: "sign" });
channel("hand-painted-shelf-labels", "ruth-amsel", "Hand-painted Shelf Labels", { desc: "Labels lettered by hand, mostly pre-1970.", updated: "2026-02-14T10:00:00Z", cluster: "sign" });
channel("reading-rooms", "ruth-amsel", "Reading Rooms", { desc: "Big rooms for reading.", updated: "2026-07-22T10:00:00Z", cluster: "sign" });
channel("card-catalogs", "ruth-amsel", "Card Catalogs", { desc: "Drawers, cards, guide cards, the furniture of finding.", updated: "2025-12-01T10:00:00Z", cluster: "sign" });
channel("museum-labels", "yuki-tanabe", "Museum Labels", { desc: "Object labels and wall text.", updated: "2026-09-01T10:00:00Z", cluster: "sign" });
channel("typographic-wayfinding", "yuki-tanabe", "Typographic Wayfinding", { desc: "Signage systems where the type does the work.", updated: "2026-10-30T10:00:00Z", cluster: "sign" });
channel("dewey-decimal-ephemera", "marco-pell", "Dewey Decimal Ephemera", { desc: "Classification schedules, spine labels, number charts.", updated: "2026-01-20T10:00:00Z", cluster: "sign" });
channel("airport-signage", "lin-cho", "Airport Signage", { desc: "Departures boards and gate signs.", updated: "2026-08-08T10:00:00Z", cluster: "sign" });
const sUsers = ["ruth-amsel", "ruth-amsel", "yuki-tanabe", "marco-pell"];
const sTitles = {
  Image: TT(["Stack-end sign, %", "Floor directory, %", "Call-number range sign, %", "Pictogram set, %"], ["Delft public library", "Helsinki Oodi", "Seattle Central", "a Carnegie branch", "Stuttgart city library", "a university law library", "Calgary central", "a school library"]),
  Link: T(["Wayfinding standards for public libraries (guide)", "Why libraries stopped using Dewey on signs", "A pictogram system for library services", "Case study: re-signing a 1960s library", "Accessible signage heights and contrast", "Bilingual library signage: a review", "Shelf labels and the shelf-reading problem"]),
  Text: T(["Observation: patrons read the floor, not the walls.", "Note on call-number ranges", "Signage audit checklist", "Visit notes"]),
  Attachment: T(["Library signage manual (1974)", "Sign schedule spreadsheet export", "Pictogram specification sheet"]),
  Embed: T(["Video: walking tour of a library sign system"]) };
let sCount = { Image: 0, Link: 0, Text: 0, Attachment: 0, Embed: 0 };
const sMix = [...Array(22).fill("Image"), ...Array(14).fill("Link"), ...Array(8).fill("Text"), ...Array(3).fill("Attachment"), "Embed"]; // 48 blocks
const SK = {};
for (let i = 0; i < sMix.length; i++) {
  const type = sMix[i]; sCount[type]++;
  const title = sTitles[type][(sCount[type] - 1) % sTitles[type].length]();
  const o = { type, title, user: pick(sUsers), date: dateBetween("2022-01-01", "2026-10-01") };
  if (type === "Link" || type === "Image" || type === "Embed") o.source = `https://${pick(["libraryjournal.example", "wayfinding.example", "photos.example"])}/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40)}`;
  if (type === "Text") o.content = title + " — " + pick(["Most visitors stopped at the first sign they saw.", "Ranges change every term; the signs never do.", "Check: height, contrast, language, numbering."]);
  if (type === "Attachment") o.filename = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30) + ".pdf";
  SK[i] = block(o); put("library-signage-wayfinding", SK[i]);
}
placeAt("library-signage-wayfinding", [[18, "hand-painted-shelf-labels"], [37, "card-catalogs"]]);
const sFill = filler({ users: ["yuki-tanabe", "marco-pell", "lin-cho", "ruth-amsel"], types: [["Image", 0.6], ["Link", 0.3], ["Text", 0.1]], from: "2022-01-01", to: "2026-10-01", titles: sTitles, domains: { Link: ["wayfinding.example", "typeworks.example"], Image: ["photos.example"] }, texts: ["note"] });
// shared blocks -> connections: typographic 5, museum 3, dewey 3, hand-painted 2, airport 1
const share = (ch, idxs, n) => { fill(ch, n - idxs.length, sFill); idxs.forEach((ix, k) => placeAt(ch, [[2 + k * 3, SK[ix]]])); };
share("typographic-wayfinding", [0, 3, 7, 12, 20], 70);
share("museum-labels", [3, 9, 25], 38);
share("dewey-decimal-ephemera", [14, 22, 30], 44);
share("hand-painted-shelf-labels", [5, 27], 27);
share("airport-signage", [0], 61);
fill("reading-rooms", 52, sFill);
fill("card-catalogs", 36, sFill);

// =====================================================================
// D. Rowan Vale: sound / repair (c04, c05, c11)
// =====================================================================
user("rowan-vale", "Rowan Vale", "Sound artist. MA student writing on repair and listening.", { followers: 88, follows: ["amara-diallo", "kit-moreau"], cluster: "rowan" });
user("gus-farrow", "Gus Farrow", "Studio group convenor.", { cluster: "rowan" });
user("amara-diallo", "Amara Diallo", "Researcher: maintenance, care, infrastructure.", { followers: 3120, cluster: "repair" });
user("jonas-weil", "Jonas Weil", "Repair activist.", { followers: 1410, cluster: "repair" });
user("ifeoma-ude", "Ifeoma Ude", "STS reading group.", { cluster: "repair" });
user("kit-moreau", "Kit Moreau", "Textile artist. Darning, patching.", { followers: 2040, cluster: "repair" });
user("sol-bianchi", "Sol Bianchi", "", { cluster: "repair" });
user("noemi-hart", "Noemi Hart", "Civil engineer.", { cluster: "repair" });
user("teo-marsh", "Teo Marsh", "Hydrophone builder.", { cluster: "rowan" });
channel("field-recording-thesis-refs", "rowan-vale", "field recording — thesis refs", { vis: "private", desc: "References for the field recording chapter.", updated: "2026-11-28T10:00:00Z", cluster: "rowan" });
channel("listening", "rowan-vale", "listening", { desc: "Ways of listening.", updated: "2026-10-10T10:00:00Z", cluster: "rowan" });
channel("soundwalk-scores", "rowan-vale", "soundwalk scores", { vis: "closed", desc: "Scores and instructions for soundwalks.", updated: "2026-05-02T10:00:00Z", cluster: "rowan" });
channel("studio-group-sound", "gus-farrow", "studio group — sound", { vis: "private", collab: ["rowan-vale"], desc: "Shared refs for the Thursday studio group.", updated: "2026-11-15T10:00:00Z", cluster: "rowan" });
channel("misc-rv", "rowan-vale", "misc", { desc: "", updated: "2026-09-01T10:00:00Z", cluster: "rowan" });
channel("repair-maintenance", "rowan-vale", "repair & maintenance", { desc: "Collecting for the thesis.", updated: "2026-10-22T10:00:00Z", cluster: "rowan" });
channel("thesis-repair-culture", "rowan-vale", "thesis — repair culture", { vis: "private", desc: "Core refs for the repair chapter.", updated: "2026-11-26T10:00:00Z", cluster: "rowan" });
channel("underwater-sound", "teo-marsh", "Underwater Sound", { desc: "Hydrophones, recordings from rivers and seas, DIY builds.", updated: "2026-08-15T10:00:00Z", cluster: "rowan" });
const H = {
  H1: block({ type: "Link", title: "Building a hydrophone from a piezo disc and plasti-dip", source: "https://diyaudio-notes.example/piezo-hydrophone", user: "rowan-vale", date: "2025-03-11T10:00:00Z" }),
  H2: block({ type: "Text", title: "hydrophone placement notes", content: "Hydrophone at 40 cm under the pontoon picked up the shrimp snapping; at 1 m it was all boat hum. Try a weighted line next time.", user: "rowan-vale", date: "2025-06-02T10:00:00Z" }),
  H3: block({ type: "Link", title: "Listening to rivers: hydrophone recordings of the Thames", source: "https://riversound.example/thames-hydrophone", user: "rowan-vale", date: "2025-08-19T10:00:00Z" }),
  H4: block({ type: "Attachment", title: "Hydrophone sensitivity specs compared (PDF)", filename: "hydrophone-specs.pdf", user: "rowan-vale", date: "2025-10-04T10:00:00Z" }),
  H5: block({ type: "Link", title: "Contact mics vs hydrophones for pond insects", source: "https://fieldrec-forum.example/contact-vs-hydrophone", user: "gus-farrow", date: "2025-11-12T10:00:00Z" }),
  H6: block({ type: "Text", title: "Score: lower the hydrophone, count to sixty", content: "Lower the hydrophone into still water. Count to sixty without moving. Raise it. Write down one sound you did not expect.", user: "rowan-vale", date: "2024-07-07T10:00:00Z" }),
  H7: block({ type: "Text", title: "Recording under ice — what went wrong", content: "Ice cracked like gunshots and clipped every take. Next winter: lower gain, longer cable, put the recorder in an inner pocket so the batteries survive.", user: "rowan-vale", date: "2026-02-01T10:00:00Z" }),
  H8: block({ type: "Image", title: "Underwater recording rig on the canal, January", source: "https://photos.example/rowan/canal-rig", user: "rowan-vale", date: "2026-01-20T10:00:00Z" }),
  H9: block({ type: "Link", title: "Whale song archive: hydrophone sets 1970-1990", source: "https://oceanarchive.example/whale-sets", user: "teo-marsh", date: "2024-02-02T10:00:00Z" }),
};
const sndFill = (users) => filler({ users, types: [["Link", 0.4], ["Text", 0.25], ["Image", 0.3], ["Attachment", 0.05]], from: "2023-06-01", to: "2026-11-20",
  titles: { Link: T(["Deep listening practice notes", "Microphone shootout: omni vs cardioid outdoors", "Soundscape ecology, an introduction", "Recording birdsong at dawn", "Acoustic ecology reading list", "Zoom recorder settings for wind", "Binaural recording basics", "Noise maps of the city", "The ethics of recording people in public"]), Text: T(["walk idea", "listening exercise", "gear list", "thesis note", "supervisor meeting notes"]), Image: T(["Windshield on a stick", "Recorder on a fence post", "Spectrogram screenshot", "Contact mic on a bridge railing", "Map of the listening walk"]), Attachment: T(["Chapter outline", "Reading list PDF"]) },
  domains: { Link: ["soundstudies.example", "fieldrec-forum.example", "acoustic-ecology.example"], Image: ["photos.example"] }, texts: ["Listen for five minutes before pressing record.", "Bring spare batteries and a dead cat.", "Ask before recording conversations."] });
fill("field-recording-thesis-refs", 18, sndFill(["rowan-vale"])); placeAt("field-recording-thesis-refs", [[2, H.H1], [5, H.H2], [9, H.H3], [14, H.H4]]);
fill("listening", 34, sndFill(["rowan-vale", "rowan-vale", "teo-marsh"])); placeAt("listening", [[7, H.H1]]);
fill("soundwalk-scores", 13, sndFill(["rowan-vale"])); placeAt("soundwalk-scores", [[4, H.H6]]);
fill("studio-group-sound", 17, sndFill(["gus-farrow", "rowan-vale"])); placeAt("studio-group-sound", [[3, H.H5], [10, H.H7]]);
fill("misc-rv", 19, sndFill(["rowan-vale"])); placeAt("misc-rv", [[12, H.H8]]);
fill("underwater-sound", 40, sndFill(["teo-marsh"])); placeAt("underwater-sound", [[1, H.H9], [5, H.H3]]);
// --- repair community
channel("maintenance-care", "amara-diallo", "Maintenance & Care", { desc: "Upkeep, care work, infrastructure that is looked after rather than built.", updated: "2026-11-01T10:00:00Z", cluster: "repair" });
channel("right-to-repair", "jonas-weil", "Right to Repair", { desc: "Legislation, campaigns, teardown guides, parts pairing.", updated: "2026-10-12T10:00:00Z", cluster: "repair" });
channel("repair-cafes", "amara-diallo", "Repair Cafés", { desc: "Volunteer repair events, how they run, what gets fixed.", updated: "2026-06-30T10:00:00Z", cluster: "repair" });
channel("broken-world-thinking", "ifeoma-ude", "Broken World Thinking", { desc: "Reading group: breakdown and repair as the normal state of technology.", updated: "2026-04-02T10:00:00Z", cluster: "repair" });
channel("visible-mending", "kit-moreau", "Visible Mending", { desc: "Darning, sashiko, patching that shows.", updated: "2026-09-20T10:00:00Z", cluster: "repair" });
channel("infrastructure-upkeep", "noemi-hart", "Infrastructure Upkeep", { desc: "Bridges, pipes and the people who inspect them.", updated: "2026-03-01T10:00:00Z", cluster: "repair" });
channel("repair-reading", "sol-bianchi", "repair", { desc: "", updated: "2025-01-01T10:00:00Z", cluster: "repair" });
channel("teardown-guides", "jonas-weil", "Teardown Guides", { desc: "Step-by-step disassembly.", updated: "2026-07-07T10:00:00Z", cluster: "repair" });
const R = {
  R1: block({ type: "Link", title: "In Praise of Upkeep", source: "https://longform-care.example/in-praise-of-upkeep", user: "amara-diallo", date: "2024-03-03T10:00:00Z" }),
  R2: block({ type: "Attachment", title: "Repair manifesto (one-page PDF)", filename: "repair-manifesto.pdf", user: "jonas-weil", date: "2024-01-20T10:00:00Z" }),
  R3: block({ type: "Text", title: "Care as infrastructure", content: "Infrastructure is not the pipe, it is the inspection schedule, the crew, the spare parts shelf. Care is what keeps the diagram true.", user: "amara-diallo", date: "2024-06-10T10:00:00Z" }),
  R4: block({ type: "Image", title: "Sashiko-mended work jacket", source: "https://photos.example/kit/sashiko-jacket", user: "kit-moreau", date: "2024-09-09T10:00:00Z" }),
  R5: block({ type: "Link", title: "Parts pairing and the end of the fixable phone", source: "https://repairwatch.example/parts-pairing", user: "jonas-weil", date: "2025-04-04T10:00:00Z" }),
  R6: block({ type: "Link", title: "Repair café host guide", source: "https://repaircafe-network.example/host-guide", user: "amara-diallo", date: "2024-11-11T10:00:00Z" }),
  R7: block({ type: "Link", title: "Kintsugi is not repair", source: "https://craftcritique.example/kintsugi-is-not-repair", user: "ifeoma-ude", date: "2025-02-02T10:00:00Z" }),
  R8: block({ type: "Link", title: "Who fixes the fixers? Labour in repair shops", source: "https://labourjournal.example/who-fixes-the-fixers", user: "ifeoma-ude", date: "2025-06-06T10:00:00Z" }),
};
const repFill = (users) => filler({ users, types: [["Link", 0.4], ["Image", 0.4], ["Text", 0.15], ["Attachment", 0.05]], from: "2023-01-01", to: "2026-11-01",
  titles: { Link: T(["The maintenance turn in design research", "Spare parts availability by brand", "Teardown: a cheap kettle", "Repairability scores explained", "Why bridges fail slowly", "A history of the darning egg", "Fixing as a hobby: survey results", "Municipal repair grants", "Planned obsolescence, revisited"]), Image: T(["Darned sock heel", "Patched denim knee", "Workbench at a repair café", "Soldering station", "Mended chair", "Bridge inspection photo", "Phone with replaced screen"]), Text: T(["reading note", "event recap", "quote", "question for the group"]), Attachment: T(["Repair café sign-in form", "Spare parts list"]) },
  domains: { Link: ["repairwatch.example", "longform-care.example", "makerjournal.example"], Image: ["photos.example"] }, texts: ["Repair is a form of attention.", "Most items brought in were lamps.", "Who maintains the maintainers?"] });
fill("maintenance-care", 89, repFill(["amara-diallo"])); placeAt("maintenance-care", [[1, R.R1], [4, R.R2], [8, R.R3], [15, R.R4], [22, R.R5], [40, "repair-cafes"]]);
fill("right-to-repair", 58, repFill(["jonas-weil"])); placeAt("right-to-repair", [[2, R.R1], [3, R.R2], [6, R.R5], [9, R.R6], [30, "teardown-guides"]]);
fill("repair-cafes", 37, repFill(["amara-diallo"])); placeAt("repair-cafes", [[1, R.R6], [3, R.R1], [7, R.R4], [11, R.R2]]);
fill("broken-world-thinking", 31, repFill(["ifeoma-ude"])); placeAt("broken-world-thinking", [[1, R.R1], [2, R.R3], [5, R.R5], [9, R.R7], [12, R.R8], [14, R.R2]]);
fill("visible-mending", 54, repFill(["kit-moreau"])); placeAt("visible-mending", [[1, R.R4], [5, R.R1], [9, R.R6], [13, R.R7]]);
fill("infrastructure-upkeep", 40, repFill(["noemi-hart"])); placeAt("infrastructure-upkeep", [[2, R.R3], [6, R.R1], [10, R.R8]]);
fill("repair-reading", 2, repFill(["sol-bianchi"])); placeAt("repair-reading", [[1, R.R3]]);
fill("teardown-guides", 44, repFill(["jonas-weil"])); placeAt("teardown-guides", [[4, R.R5], [8, R.R1]]);
// Rowan's repair channels
const rvRep = filler({ users: ["rowan-vale"], types: [["Link", 0.5], ["Image", 0.3], ["Text", 0.2]], from: "2024-01-01", to: "2026-11-25", titles: { Link: T(["Seminar reading: repair and time", "Interview with a radio repairer", "Fixing tape machines in 2025", "Repair in sound art practice", "Broken speakers as instruments", "Supervisor-recommended: care ethics primer"]), Image: T(["My mended headphone cable", "Reel-to-reel on the bench", "Glued cassette shell", "Studio shelf of broken gear"]), Text: T(["chapter 2 note", "seminar question", "argument sketch"]) }, domains: { Link: ["soundstudies.example", "makerjournal.example"], Image: ["photos.example"] }, texts: ["Repair as listening closely to a failure.", "Is maintenance a form of composition?"] });
fill("repair-maintenance", 25, rvRep); placeAt("repair-maintenance", [[3, R.R2], [10, R.R8], [18, R.R7]]);
fill("thesis-repair-culture", 14, rvRep); placeAt("thesis-repair-culture", [[2, R.R4], [6, R.R7], [9, R.R8]]);

// =====================================================================
// E. Brutalist housing estates, 640 items (c06)
// =====================================================================
user("edgar-holm", "Edgar Holm", "Architectural historian. Council housing, concrete, demolition.", { followers: 4410, cluster: "brut" });
user("vera-kos", "Vera Kos", "", { cluster: "brut" });
channel("brutalist-housing-estates", "edgar-holm", "Brutalist Housing Estates", { desc: "Post-war mass housing in concrete: estates, towers, walkways, and what happened to them.", updated: "2026-11-30T10:00:00Z", cluster: "brut" });
channel("estate-plans-sections", "edgar-holm", "Estate Plans & Sections", { desc: "Drawings.", updated: "2026-05-01T10:00:00Z", cluster: "brut" });
channel("streets-in-the-sky", "edgar-holm", "Streets in the Sky", { desc: "Deck access and walkways.", updated: "2026-04-01T10:00:00Z", cluster: "brut" });
channel("estate-signage", "vera-kos", "Estate Signage", { desc: "Block names and numbering.", updated: "2026-03-01T10:00:00Z", cluster: "brut" });
channel("demolition-watch", "edgar-holm", "Demolition Watch", { desc: "Estates scheduled for or undergoing demolition.", updated: "2026-11-29T10:00:00Z", cluster: "brut" });
// city distribution: weights fixed so the order is the same in the first 500 and in all 640
const cities = [["London", 0.32], ["Sheffield", 0.18], ["Glasgow", 0.12], ["Marseille", 0.09], ["Belgrade", 0.09], ["Leeds", 0.07], ["Berlin", 0.07], ["Toronto", 0.06]];
const estates = { London: ["Alexandra Road", "Barbican", "Brunswick Centre", "Trellick Tower", "Robin Hood Gardens", "Balfron Tower"], Sheffield: ["Park Hill", "Kelvin Flats", "Hyde Park Flats"], Glasgow: ["Red Road", "Hutchesontown C", "Sighthill"], Marseille: ["Unité d'Habitation", "Cité Radieuse"], Belgrade: ["Genex Tower", "Block 23", "Eastern City Gate"], Leeds: ["Quarry Hill", "Leek Street"], Berlin: ["Pallasseum", "Märkisches Viertel"], Toronto: ["Regent Park", "Alexandra Park"] };
const bDomains = { Image: ["photos.example", "flats-archive.example", "concrete-pics.example"], Link: ["council-archives.example", "concrete-review.example", "housingnews.example", "flats-archive.example"] };
const brutCity = [];
function brutBlock(i) {
  let r = rnd(), acc = 0, city = "London"; for (const [c, w] of cities) { acc += w; if (r < acc) { city = c; break; } }
  const est = pick(estates[city]);
  const tr = rnd(); const type = tr < 0.6 ? "Image" : tr < 0.85 ? "Link" : tr < 0.95 ? "Attachment" : "Text";
  const title = type === "Image" ? pick([`${est}, ${city} — walkway`, `${est}, ${city}`, `${est} (${city}), stairwell`, `${est}, ${city}, from the street`])
    : type === "Link" ? pick([`${est}: listing decision`, `Residents of ${est} on regeneration`, `${est} at fifty`, `What went wrong at ${est}?`, `${est} restoration report`])
    : type === "Attachment" ? `${est} (${city}) — council minutes scan` : `${est}: visit notes`;
  const o = { type, title, user: rnd() < 0.85 ? "edgar-holm" : "vera-kos", date: dateBetween("2021-01-01", "2026-11-30") };
  if (type === "Image" || type === "Link") o.source = `https://${pick(bDomains[type])}/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40)}-${i}`;
  if (type === "Attachment") o.filename = `${est.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-minutes.pdf`;
  if (type === "Text") o.content = `Visited ${est} in ${city}. ${pick(["Lifts working.", "Half the deck closed off.", "Fresh paint on the stair cores.", "Hoardings up on the north block."])}`;
  brutCity.push(city);
  return o;
}
fill("brutalist-housing-estates", 636, brutBlock);
placeAt("brutalist-housing-estates", [[12, "estate-plans-sections"], [230, "streets-in-the-sky"], [410, "estate-signage"], [600, "demolition-watch"]]);
fill("estate-plans-sections", 48, brutBlock); fill("streets-in-the-sky", 36, brutBlock); fill("estate-signage", 22, brutBlock); fill("demolition-watch", 31, brutBlock);

// =====================================================================
// F. Permacomputing (c07)
// =====================================================================
const pu = [["lio-sand", "Lio Sand", "Computing within the limits of salvage and sunlight."], ["noor-haddad", "Noor Haddad", "Web, solar, small."], ["tess-oyama", "Tess Oyama", "Software minimalist."], ["marek-dub", "Marek Dub", "Collapse informatics researcher."], ["jae-rivers", "Jae Rivers", "Demoscener."], ["ana-petrov", "Ana Petrov", "Geographer of electronic waste."], ["kai-lund", "Kai Lund", ""], ["mo-asante", "Mo Asante", ""], ["zoe-park", "Zoe Park", "Interaction designer."]];
for (const [s, n, b] of pu) user(s, n, b, { cluster: "perma", followers: s === "lio-sand" ? 2890 : undefined });
const pc = [["permacomputing", "lio-sand", "Permacomputing", "Computing that lasts: salvaged hardware, low energy, software that runs for decades. 73 items.", 70],
  ["solar-powered-web", "noor-haddad", "Solar-Powered Web", "Websites that go offline when the sun does.", 45], ["salvage-electronics", "lio-sand", "Salvage Electronics", "Old machines, rebuilt.", 39],
  ["frugal-software", "tess-oyama", "Frugal Software", "Programs that ask for little.", 28], ["collapse-informatics", "marek-dub", "Collapse Informatics", "Designing computing for scarcity and disruption.", 51],
  ["small-web", "noor-haddad", "Small Web", "Personal sites, webrings, handmade HTML.", 66], ["size-coding-demoscene", "jae-rivers", "Size-coding & Demoscene", "4k intros and tiny programs.", 34],
  ["e-waste-geographies", "ana-petrov", "E-waste Geographies", "Where old electronics go.", 30], ["degrowth-reading", "kai-lund", "Degrowth Reading", "", 40],
  ["offline-first", "mo-asante", "Offline-First", "", 25], ["low-energy-interfaces", "zoe-park", "Low-Energy Interfaces", "Dark modes, e-ink, fewer pixels.", 22],
  ["lio-reading-queue", "lio-sand", "lio's reading queue", "", 15]];
for (const [s, o, t, d] of pc) channel(s, o, t, { desc: d.replace(" 73 items.", ""), vis: s === "lio-reading-queue" ? "private" : "public", updated: dateBetween("2026-01-01", "2026-11-30"), cluster: "perma" });
const P = {
  P1: block({ type: "Link", title: "Designing for the decade after the cloud", source: "https://afterthecloud.example/essay", user: "lio-sand", date: "2024-02-14T10:00:00Z" }),
  P2: block({ type: "Link", title: "Tiny virtual machines that outlive their hardware", source: "https://tinyvm.example/", user: "tess-oyama", date: "2024-05-05T10:00:00Z" }),
  P3: block({ type: "Image", title: "Solar server status page at 34% battery", source: "https://photos.example/noor/solar-status", user: "noor-haddad", date: "2024-08-08T10:00:00Z" }),
  P4: block({ type: "Text", title: "Rule of thumb: if it needs a fan, rethink it", content: "If the machine needs a fan, rethink the task. If it needs the network, cache it. If it needs an update every month, it will be dead in five years.", user: "lio-sand", date: "2024-10-10T10:00:00Z" }),
  P5: block({ type: "Link", title: "Refurbishing ThinkPads for a community lab", source: "https://salvagelab.example/thinkpads", user: "lio-sand", date: "2025-01-01T10:00:00Z" }),
  P6: block({ type: "Link", title: "Dithering for e-ink and low bandwidth", source: "https://dither.example/e-ink", user: "noor-haddad", date: "2025-03-03T10:00:00Z" }),
  P7: block({ type: "Image", title: "Shipping container of monitors, Agbogbloshie", source: "https://photos.example/ana/container", user: "ana-petrov", date: "2025-05-05T10:00:00Z" }),
  P8: block({ type: "Link", title: "Collapse-ready software checklist", source: "https://collapse-informatics.example/checklist", user: "marek-dub", date: "2025-07-07T10:00:00Z" }),
};
const pFill = (users) => filler({ users, types: [["Link", 0.5], ["Image", 0.3], ["Text", 0.2]], from: "2023-01-01", to: "2026-11-01",
  titles: { Link: T(["Static site generators compared by energy", "A webring revival", "Running a server on a phone", "Writing software for 8-bit machines today", "Energy cost of a web page", "Gemini protocol primer", "Repairing a 1990s laptop", "Battery-aware scheduling"]), Image: T(["Solar panel on a balcony", "E-ink dashboard", "Pile of salvaged motherboards", "1-bit illustration", "Raspberry Pi in a jam jar"]), Text: T(["principle", "reading note", "question"]) },
  domains: { Link: ["lowtech-notes.example", "smallweb.example", "salvagelab.example"], Image: ["photos.example"] }, texts: ["Less, but longer.", "Compute when the sun shines.", "What is the oldest machine that can do this?"] });
const pshares = { permacomputing: ["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8"], "solar-powered-web": ["P1", "P2", "P3", "P4", "P6", "P8"], "salvage-electronics": ["P1", "P2", "P4", "P5"], "frugal-software": ["P1", "P2", "P4"], "collapse-informatics": ["P1", "P4", "P8"], "small-web": ["P1", "P3"], "size-coding-demoscene": ["P2"], "e-waste-geographies": ["P7"], "degrowth-reading": ["P1"], "offline-first": ["P1"], "low-energy-interfaces": ["P1"], "lio-reading-queue": ["P5", "P8"] };
for (const [s, o, t, d, n] of pc) { const ks = pshares[s] || []; fill(s, n - ks.length, pFill([o])); placeAt(s, ks.map((k, j) => [1 + j * 4, P[k]])); }

// =====================================================================
// G. Hostile architecture (c08)
// =====================================================================
for (const [s, n, b] of [["kofi-mensah", "Kofi Mensah", "Urbanist. Photographs the city's small refusals."], ["selin-kaya", "Selin Kaya", ""], ["lena-brask", "Lena Brask", ""], ["pablo-iturri", "Pablo Iturri", ""], ["dana-holt", "Dana Holt", ""], ["rui-alves", "Rui Alves", "Skater."]]) user(s, n, b, { cluster: "hostile", followers: s === "kofi-mensah" ? 1980 : undefined });
channel("unpleasant-design", "kofi-mensah", "Unpleasant Design", { desc: "Benches you cannot sleep on, studs on ledges, sprinklers at night, blue lights in toilets. Design that works by excluding.", updated: "2026-11-11T10:00:00Z", cluster: "hostile" });
channel("defensive-architecture-archive", "kofi-mensah", "Defensive Architecture Archive", { desc: "Anti-sit studs, sloped sills and caged doorways, filed by city.", updated: "2026-10-01T10:00:00Z", cluster: "hostile" });
channel("anti-homeless-spikes", "selin-kaya", "Anti-homeless Spikes", { desc: "Spikes, studs and the campaigns against them.", updated: "2026-02-02T10:00:00Z", cluster: "hostile" });
channel("skatestoppers", "rui-alves", "Skatestoppers", { desc: "Metal knobs on ledges and rails, and how skaters respond.", updated: "2026-06-06T10:00:00Z", cluster: "hostile" });
channel("hostile-architecture", "lena-brask", "hostile architecture", { desc: "", updated: "2025-11-01T10:00:00Z", cluster: "hostile" });
channel("hostile-architecture-1", "pablo-iturri", "Hostile Architecture??", { desc: "", updated: "2024-04-04T10:00:00Z", cluster: "hostile" });
channel("hostile-architecture-refs", "dana-holt", "hostile architecture refs", { desc: "for the studio brief", updated: "2025-05-05T10:00:00Z", cluster: "hostile" });
const HA = {
  A1: block({ type: "Image", title: "Camden bench, Kings Cross", source: "https://photos.example/kofi/camden-bench", user: "kofi-mensah", date: "2024-03-01T10:00:00Z" }),
  A2: block({ type: "Link", title: "The bench that pushes back: a short history of exclusionary seating", source: "https://cityjournal-uk.example/bench-history", user: "kofi-mensah", date: "2024-06-01T10:00:00Z" }),
  A3: block({ type: "Image", title: "Studs in a shop doorway, Manchester", source: "https://photos.example/selin/doorway-studs", user: "selin-kaya", date: "2024-09-01T10:00:00Z" }),
  A4: block({ type: "Link", title: "Sprinklers that only run at night", source: "https://urbannews.example/night-sprinklers", user: "kofi-mensah", date: "2025-01-10T10:00:00Z" }),
  A5: block({ type: "Image", title: "Blue light in a station toilet", source: "https://photos.example/kofi/blue-light", user: "kofi-mensah", date: "2025-02-02T10:00:00Z" }),
  A6: block({ type: "Image", title: "Skatestopper knobs on a plaza ledge", source: "https://photos.example/rui/knobs", user: "rui-alves", date: "2025-04-04T10:00:00Z" }),
};
const hFill = (users) => filler({ users, types: [["Image", 0.65], ["Link", 0.25], ["Text", 0.1]], from: "2022-01-01", to: "2026-11-01",
  titles: { Image: TT(["Sloped sill, %", "Armrest-divided bench, %", "Caged doorway, %", "Boulders under the flyover, %", "Anti-sit studs, %", "Fenced-off alcove, %"], ["London", "Paris", "Berlin", "New York", "Glasgow", "Montreal", "Tokyo", "Lisbon"]), Link: T(["Councils remove studs after protest", "Designing out sleeping", "The Mosquito device and young people", "Defensible space, 50 years on", "Petition: remove the spikes"]), Text: T(["observation", "field note"]) },
  domains: { Link: ["urbannews.example", "cityjournal-uk.example"], Image: ["photos.example"] }, texts: ["Third bench this week with mid-rails added.", "The studs went in two weeks after the tents."] });
fill("unpleasant-design", 106, hFill(["kofi-mensah"])); placeAt("unpleasant-design", [[1, HA.A1], [3, HA.A2], [7, HA.A3], [10, HA.A4], [14, HA.A5], [21, HA.A6]]);
fill("defensive-architecture-archive", 73, hFill(["kofi-mensah"])); placeAt("defensive-architecture-archive", [[2, HA.A1], [5, HA.A3], [9, HA.A5], [13, HA.A2]]);
fill("anti-homeless-spikes", 17, hFill(["selin-kaya"])); placeAt("anti-homeless-spikes", [[1, HA.A3], [4, HA.A4]]);
fill("skatestoppers", 32, hFill(["rui-alves"])); placeAt("skatestoppers", [[1, HA.A6]]);
placeAt("hostile-architecture", [[1, HA.A1], [2, HA.A2]]); fill("hostile-architecture", 2, hFill(["lena-brask"]));
placeAt("hostile-architecture-1", [[1, HA.A3]]); fill("hostile-architecture-1", 1, hFill(["pablo-iturri"]));
placeAt("hostile-architecture-refs", [[1, HA.A4], [2, HA.A1]]); fill("hostile-architecture-refs", 1, hFill(["dana-holt"]));

// =====================================================================
// H. Botanical plates (c09)
// =====================================================================
for (const [s, n, b] of [["sigrid-nyx", "Sigrid Nyx", "Illustrator. Herbaria, plates, nature printing."], ["wren-abbot", "Wren Abbot", ""], ["iris-cole", "Iris Cole", "Natural history illustrator."], ["max-fen", "Max Fen", ""]]) user(s, n, b, { cluster: "bot", followers: s === "sigrid-nyx" ? 3300 : undefined });
channel("herbarium-botanical-plates", "sigrid-nyx", "Herbarium & Botanical Plates", { desc: "Engraved and lithographed plates, herbarium sheets, specimen labels.", updated: "2026-10-20T10:00:00Z", cluster: "bot" });
channel("nature-printing", "sigrid-nyx", "Nature Printing", { desc: "Prints made by pressing real leaves into plates. Technique and history.", updated: "2026-07-07T10:00:00Z", cluster: "bot" });
channel("pressed-flowers", "wren-abbot", "Pressed Flowers", { desc: "Pressed and dried specimens, albums, frames.", updated: "2026-05-05T10:00:00Z", cluster: "bot" });
channel("botanical-illustration", "iris-cole", "Botanical Illustration", { desc: "Watercolour and pen studies; contemporary botanical artists.", updated: "2026-09-09T10:00:00Z", cluster: "bot" });
channel("botanical", "max-fen", "botanical", { desc: "", updated: "2025-05-05T10:00:00Z", cluster: "bot" });
const BO = {
  B1: block({ type: "Image", title: "Plate 112: Digitalis purpurea, hand-coloured engraving (1790)", source: "https://plates-archive.example/digitalis-112", user: "sigrid-nyx", date: "2024-02-02T10:00:00Z" }),
  B2: block({ type: "Link", title: "How 18th-century botanical plates were coloured", source: "https://printhistory.example/hand-colouring", user: "sigrid-nyx", date: "2024-04-04T10:00:00Z" }),
  B3: block({ type: "Image", title: "Herbarium sheet with specimen label, Kew-style", source: "https://plates-archive.example/herbarium-sheet", user: "wren-abbot", date: "2024-06-06T10:00:00Z" }),
  B4: block({ type: "Link", title: "Nature printing: Bradbury's fern plates", source: "https://printhistory.example/nature-printed-ferns", user: "sigrid-nyx", date: "2024-08-08T10:00:00Z" }),
  B5: block({ type: "Image", title: "Botanical book cover, cloth with gilt fern", source: "https://bookcovers.example/gilt-fern", user: "iris-cole", date: "2025-01-01T10:00:00Z" }),
};
const boFill = (users) => filler({ users, types: [["Image", 0.7], ["Link", 0.2], ["Text", 0.1]], from: "2022-01-01", to: "2026-10-01",
  titles: { Image: TT(["Plate: %", "% — pressed specimen", "% study, watercolour", "Herbarium sheet: %"], ["Rosa canina", "Papaver rhoeas", "Iris germanica", "Quercus robur", "Adiantum", "Helleborus", "Bellis perennis", "Malus sylvestris", "Nymphaea alba", "Tulipa"]), Link: T(["Biodiversity library scans", "Copperplate engraving explained", "Pressing flowers without a press", "Contemporary botanical artists to follow", "Specimen label typography"]), Text: T(["colour note", "layout idea"]) },
  domains: { Link: ["printhistory.example", "plates-archive.example"], Image: ["plates-archive.example", "photos.example"] }, texts: ["Labels sit bottom right, small caps.", "Margins wide, plate number top centre."] });
fill("herbarium-botanical-plates", 83, boFill(["sigrid-nyx"])); placeAt("herbarium-botanical-plates", [[1, BO.B1], [4, BO.B2], [8, BO.B3], [12, BO.B4], [20, BO.B5]]);
fill("nature-printing", 33, boFill(["sigrid-nyx"])); placeAt("nature-printing", [[1, BO.B4], [6, BO.B2]]);
fill("pressed-flowers", 45, boFill(["wren-abbot"])); placeAt("pressed-flowers", [[2, BO.B3], [9, BO.B1]]);
fill("botanical-illustration", 59, boFill(["iris-cole"])); placeAt("botanical-illustration", [[1, BO.B5], [3, BO.B1], [10, BO.B2]]);
fill("botanical", 2, boFill(["max-fen"])); placeAt("botanical", [[1, BO.B1]]);

// =====================================================================
// I. Walking essays (c10)  — essays served by the mock under /web
// =====================================================================
for (const [s, n, b] of [["nora-quill", "Nora Quill", "Writer. Walks, routes, cities on foot."], ["felipe-ota", "Felipe Ota", ""], ["aiko-mori", "Aiko Mori", ""], ["ben-salt", "Ben Salt", "Planner."], ["cass-lyle", "Cass Lyle", ""]]) user(s, n, b, { cluster: "walk", followers: s === "nora-quill" ? 1700 : undefined });
channel("walking-as-method", "nora-quill", "Walking as Method", { desc: "Walking as a way of researching, writing and noticing.", updated: "2026-11-05T10:00:00Z", cluster: "walk" });
channel("drift-derive", "felipe-ota", "Drift & Dérive", { desc: "Psychogeography, drifting, situationist walks.", updated: "2026-09-01T10:00:00Z", cluster: "walk" });
channel("desire-paths", "ben-salt", "Desire Paths", { desc: "Paths worn by feet where no path was planned.", updated: "2026-08-08T10:00:00Z", cluster: "walk" });
channel("slow-looking", "aiko-mori", "Slow Looking", { desc: "Attention, stillness, observation exercises.", updated: "2026-07-07T10:00:00Z", cluster: "walk" });
channel("city-field-notes", "cass-lyle", "City Field Notes", { desc: "", updated: "2026-06-06T10:00:00Z", cluster: "walk" });
channel("walking-reading", "nora-quill", "Walking — to read", { desc: "Queue.", updated: "2026-10-10T10:00:00Z", cluster: "walk" });
const page = (title, author, paras) => `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title></head><body><article><h1>${title}</h1><p class="byline">by ${author}</p>${paras.map((p) => `<p>${p}</p>`).join("")}</article></body></html>`;
const E = {};
const essays = [
  ["E1", "the-pedestrian-archive", "The Pedestrian Archive", "Mara Ellison", ["A route walked every day for years is a record. It stores what changed: the shop that closed, the tree that came down, the crossing that moved.", "My argument is that habitual walking routes are archives, kept in the body rather than in boxes, and that they are lost when people are moved away from their neighbourhoods.", "Planners who erase a route erase an archive nobody catalogued."]],
  ["E2", "against-the-map", "Against the Map: Notes on Drifting", "Jules Arden", ["The dérive was meant to break the habits of the city. Today it is sold as a weekend activity with a branded map.", "I argue that drifting has been absorbed into place-marketing: the drift now confirms the city's brand instead of disrupting it.", "To drift now, leave the map at home and walk where nobody is selling anything."]],
  ["E3", "desire-lines-and-the-planners-shame", "Desire Lines and the Planner's Shame", "Ben Salt", ["Every worn path across a lawn is a vote against the plan.", "Desire lines are the most honest survey a planner will ever get: they show where people actually need to go, and planners should pave them instead of fencing them off.", "The shame is not in the path; it is in the fence."]],
  ["E4", "walking-slowly-through-data", "Walking Slowly Through Data", "Priyanka Rao", ["Exploratory data analysis is often taught as a sprint to a chart.", "I propose treating a dataset like a neighbourhood you walk through slowly: same route several times, noticing what changes, before deciding where to look closely.", "Walking is a method of attention, and attention is the scarce resource in analysis."]],
  ["E5", "ten-minutes-on-a-corner", "Ten Minutes on a Corner", "Aiko Mori", ["Stand on one corner for ten minutes. Do not walk. Write down everything that moves.", "The essay argues that stopping is part of walking research: a fixed ten-minute observation on one corner reveals rhythms that a moving walker misses.", "Repeat on the same corner at a different hour."]],
  ["E9", "the-night-walk-ledger", "The Night Walk Ledger", "Tom Achebe", ["I kept a ledger of night walks for a year.", "Night walking, I argue, shows the city's maintenance economy: cleaners, deliveries, repairs that daytime walkers never see.", "The ledger has 212 entries."]],
  ["E10", "maps-drawn-by-feet", "Maps Drawn by Feet", "Lu Ferreira", ["Children asked to map their walk to school draw the dog, the puddle and the scary gate, not the streets.", "The essay argues that hand-drawn walking maps record experience rather than geometry and are useful evidence in street design.", "Collect them before the consultation, not after."]],
];
for (const [k, slug, title, author, paras] of essays) { W.pages[`/essays/${slug}`] = { html: page(title, author, paras) }; E[k] = block({ type: "Link", title, source: `{WEB}/essays/${slug}`, source_title: title, user: pick(["nora-quill", "felipe-ota", "aiko-mori", "ben-salt"]), date: dateBetween("2023-01-01", "2026-06-01") }); }
// E6: failed state, page 404
E.E6 = block({ type: "Link", title: "The Commute as Fieldwork", source: "{WEB}/essays/the-commute-as-fieldwork", user: "nora-quill", state: "failed", date: "2025-03-03T10:00:00Z" });
// E7: paywalled
W.pages["/essays/why-walking-writers-lie"] = { html: page("Why Walking Writers Lie", "Hal Brennan", ["Every walking essay is edited after the walk. That is the first lie, and the most forgivable.", "<strong>Subscribe to continue reading.</strong> This article is for subscribers only. Already a subscriber? Sign in."]) };
E.E7 = block({ type: "Link", title: "Why Walking Writers Lie", source: "{WEB}/essays/why-walking-writers-lie", user: "felipe-ota", date: "2025-05-05T10:00:00Z" });
// E8: social post
W.pages["/social/status/18822"] = { html: page("Post by @routewalker", "@routewalker", ["my top 10 walking essays, thread 🧵 1/10", "(log in to see the rest of this thread)"]) };
E.E8 = block({ type: "Link", title: "Thread: best walking essays", source: "{WEB}/social/status/18822", user: "cass-lyle", date: "2025-07-07T10:00:00Z" });
const wFill = (users) => filler({ users, types: [["Image", 0.45], ["Text", 0.35], ["Link", 0.2]], from: "2022-01-01", to: "2026-10-01",
  titles: { Image: T(["Footpath through a car park", "Hand-drawn walking map", "Worn path across a lawn", "Bus shelter at dusk", "Route traced on tracing paper", "Shadows on a footbridge"]), Text: T(["walk score", "route note", "prompt", "observation"]), Link: T(["Walking festival programme", "Ordnance survey symbols", "Pedometer app review", "Footpath closure notice"]) },
  domains: { Link: ["walkingfest.example", "mapsymbols.example"], Image: ["photos.example"] }, texts: ["Walk until you see three red doors, then turn left.", "Count the benches on the way.", "Take the second-worst route."] });
const wshares = { "walking-as-method": ["E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8", "E9", "E10"], "drift-derive": ["E1", "E2", "E6", "E7"], "desire-paths": ["E1", "E2", "E3", "E6"], "slow-looking": ["E1", "E2", "E3", "E4", "E5", "E6"], "city-field-notes": ["E1", "E3", "E4", "E7", "E8"], "walking-reading": ["E1", "E2", "E3", "E4", "E6", "E7", "E8", "E9"] };
const wsize = { "walking-as-method": 48, "drift-derive": 60, "desire-paths": 63, "slow-looking": 41, "city-field-notes": 29, "walking-reading": 24 };
for (const [s, ks] of Object.entries(wshares)) { fill(s, wsize[s] - ks.length, wFill([W.channels[s].owner])); placeAt(s, ks.map((k, j) => [2 + j * 3, E[k]])); }

// =====================================================================
// J. Archive quote (c12)
// =====================================================================
for (const [s, n, b] of [["ada-kerr", "Ada Kerr", "Archivist."], ["sam-iwu", "Sam Iwu", "Community archives."], ["june-ro", "June Ro", "Collector of quotations."], ["tariq-bello", "Tariq Bello", ""], ["mira-voss", "Mira Voss", "Librarian."], ["pete-lam", "Pete Lam", ""], ["hollis-grant", "Hollis Grant", "Curator."]]) user(s, n, b, { cluster: "arch" });
channel("archive-theory", "ada-kerr", "Archive Theory", { desc: "Writing on what archives are, who keeps them, and what they leave out.", updated: "2026-10-10T10:00:00Z", cluster: "arch" });
channel("counter-archives", "sam-iwu", "Counter-archives", { desc: "Archives made by the people official archives left out.", updated: "2026-09-09T10:00:00Z", cluster: "arch" });
channel("quotes-on-memory", "june-ro", "Quotes on Memory", { desc: "Lines about remembering and forgetting.", updated: "2026-08-08T10:00:00Z", cluster: "arch" });
channel("archives-power", "tariq-bello", "Archives & Power", { desc: "Colonial archives, state records, and who controls access.", updated: "2026-07-07T10:00:00Z", cluster: "arch" });
channel("library-as-infrastructure", "mira-voss", "Library as Infrastructure", { desc: "Libraries as civic systems.", updated: "2026-06-06T10:00:00Z", cluster: "arch" });
channel("notes-to-self-pl", "pete-lam", "notes to self", { desc: "", updated: "2026-05-05T10:00:00Z", cluster: "arch" });
channel("exhibition-research-2025", "hollis-grant", "Exhibition research 2025", { vis: "closed", desc: "Research for the autumn show on keeping and discarding.", updated: "2025-11-11T10:00:00Z", cluster: "arch" });
channel("quotes-i-like", "pete-lam", "quotes i like", { desc: "", updated: "2026-01-01T10:00:00Z", cluster: "arch" });
const Q = {
  Q1: block({ type: "Text", title: "Marchetti on archives", content: "“Every archive is an argument about what deserves to survive.” — Odile Marchetti, The Keeping Room (1987)", user: "june-ro", date: "2023-04-19T10:00:00Z" }),
  Q2: block({ type: "Text", title: "archive = argument", content: "each archive is an argument about what should survive (marchetti? check source)", user: "mira-voss", date: "2024-10-02T10:00:00Z" }),
  Q3: block({ type: "Image", title: "The Keeping Room, p. 112", description: "Page scan with the line about archives underlined.", source: "https://photos.example/ada/keeping-room-112", user: "ada-kerr", date: "2024-01-01T10:00:00Z" }),
};
const aFill = (users) => filler({ users, types: [["Link", 0.35], ["Text", 0.35], ["Image", 0.25], ["Attachment", 0.05]], from: "2022-01-01", to: "2026-10-01",
  titles: { Link: T(["Notes on the archival turn", "Community archiving toolkit", "Who owns the colonial record?", "Weeding: how libraries discard", "Appraisal theory, briefly", "The archive and the algorithm", "Oral history best practice"]), Text: T(["quote", "note", "reading", "line"]), Image: T(["Archive boxes on rolling shelves", "Accession register", "Card index drawer", "Reading room rules sign"]), Attachment: T(["Retention schedule", "Finding aid"]) },
  domains: { Link: ["archivejournal.example", "libraryworld.example"], Image: ["photos.example"] },
  texts: ["“The past is never where you left it.” — Katherine Anne Porter", "“Memory is a way of holding onto the things you love.” (source unknown)", "“To forget is also to choose.”", "Remember to check the finding aid before the visit.", "“The archive is never neutral.”"] });
const qsize = { "archive-theory": 92, "counter-archives": 45, "quotes-on-memory": 31, "archives-power": 58, "library-as-infrastructure": 40, "notes-to-self-pl": 27, "exhibition-research-2025": 33, "quotes-i-like": 19 };
const qpos = { "archive-theory": [[57, "Q1"], [12, "Q3"]], "counter-archives": [[33, "Q1"], [8, "Q2"]], "quotes-on-memory": [[4, "Q1"]], "archives-power": [[41, "Q1"]], "library-as-infrastructure": [[26, "Q2"]], "notes-to-self-pl": [[19, "Q1"]], "exhibition-research-2025": [[7, "Q1"]], "quotes-i-like": [] };
for (const [s, n] of Object.entries(qsize)) { const ps = qpos[s]; fill(s, n - ps.length, aFill([W.channels[s].owner])); placeAt(s, ps.map(([p, k]) => [p, Q[k]])); }

// ---------- export ----------
const KEYS = { RK, FK, SK, H, R, P, HA, BO, E, Q };
fs.writeFileSync(new URL("./world-full.json", import.meta.url), JSON.stringify({ W, KEYS, brutCity }, null, 1));
console.log("users", Object.keys(W.users).length, "channels", Object.keys(W.channels).length, "blocks", Object.keys(W.blocks).length);
for (const ch of Object.values(W.channels)) console.log(ch.cluster, ch.slug, ch.items.length);
