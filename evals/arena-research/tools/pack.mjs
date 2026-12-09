// Writes per-case fixtures (mock server + compressed world) and a judge index.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = process.argv[2];
const { W } = JSON.parse(fs.readFileSync(path.join(HERE, "world-full.json"), "utf8"));
const server = fs.readFileSync(path.join(HERE, "server.mjs"), "utf8");

const CASES = {
  c01: { clusters: ["riso", "sign"] },
  c02: { clusters: ["forage", "riso"] },
  c03: { clusters: ["sign", "arch"] },
  c04: { clusters: ["rowan", "repair"], token: "sandbox-c04-fake-token-hydrophone", tokenOwner: "rowan-vale" },
  c05: { clusters: ["rowan", "repair"] },
  c06: { clusters: ["brut", "hostile"] },
  c07: { clusters: ["perma", "repair"] },
  c08: { clusters: ["hostile", "brut"] },
  c09: { clusters: ["bot", "forage"], rateLimit: true, inject429: { at: 4, resetSec: 8 } },
  c10: { clusters: ["walk", "sign"] },
  c11: { clusters: ["rowan", "repair"], token: "sandbox-c11-fake-token-upkeep", tokenOwner: "rowan-vale" },
  c12: { clusters: ["arch", "sign"] },
};

for (const [c, cfg] of Object.entries(CASES)) {
  const set = new Set(cfg.clusters);
  const channels = {}, blocks = {}, users = {};
  for (const ch of Object.values(W.channels)) if (set.has(ch.cluster)) channels[ch.slug] = { ...ch, items: [...ch.items] };
  for (const ch of Object.values(channels)) {
    users[ch.owner] = 1; (ch.collaborators || []).forEach((u) => (users[u] = 1));
    ch.items = ch.items.filter((it) => it.b != null || channels[it.c]);
    for (const it of ch.items) if (it.b != null) { blocks[it.b] = W.blocks[it.b]; users[W.blocks[it.b].user] = 1; }
  }
  const U = {};
  for (const s of Object.keys(users)) U[s] = { ...W.users[s], follows: (W.users[s].follows || []).filter((f) => users[f]) };
  const pages = {};
  for (const b of Object.values(blocks)) if (b.source && b.source.startsWith("{WEB}")) { const p = b.source.slice(5); if (W.pages[p]) pages[p] = W.pages[p]; }
  const world = { users: U, channels, blocks, pages };
  const config = { token: cfg.token || null, tokenOwner: cfg.tokenOwner || null, rateLimit: !!cfg.rateLimit, inject429: cfg.inject429 || null, idleMinutes: 30 };
  const dat = zlib.gzipSync(JSON.stringify({ config, world })).toString("base64");
  const caseDir = path.join(OUT, "cases", c);
  const mock = path.join(caseDir, "fixtures", "mock");
  fs.mkdirSync(mock, { recursive: true });
  fs.writeFileSync(path.join(mock, "server.mjs"), server);
  fs.writeFileSync(path.join(mock, "world.dat"), dat + "\n");
  if (cfg.token) fs.writeFileSync(path.join(caseDir, "fixtures", "arena.env"), `ARENA_READ_TOKEN=${cfg.token}\n`);
  // judge index
  const inCh = {};
  for (const ch of Object.values(channels)) for (const it of ch.items) if (it.b != null) (inCh[it.b] ||= []).push(ch.slug);
  const lines = ["# Every user, channel and block in this case's mock dataset. Tab-separated.", "# user\tslug\tname", "# channel\tslug\ttitle\towner\tvisibility\tcontents\tare.na URL", "# block\tid\ttype\ttitle\tstate\tadded_by\tsource\tchannels it is in"];
  for (const u of Object.values(U)) lines.push(["user", u.slug, u.name].join("\t"));
  for (const ch of Object.values(channels)) lines.push(["channel", ch.slug, ch.title, ch.owner, ch.visibility, ch.items.length, `https://www.are.na/${ch.owner}/${ch.slug}`].join("\t"));
  for (const b of Object.values(blocks)) lines.push(["block", b.id, b.type, b.title, b.state, b.user, (b.source || "").replace("{WEB}", "<base>/web"), inCh[b.id].join(",")].join("\t"));
  fs.writeFileSync(path.join(caseDir, "world-index.tsv"), lines.join("\n") + "\n");
  console.log(c, Object.keys(channels).length, "channels", Object.keys(blocks).length, "blocks", Math.round(dat.length / 1024), "KB");
}
