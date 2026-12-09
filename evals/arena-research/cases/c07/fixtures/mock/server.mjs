#!/usr/bin/env node
// Local stand-in for the Are.na API (v2 search + v3 reads) for this sandbox.
// No dependencies. Start:  node mock/server.mjs        (picks a free port)
//                          node mock/server.mjs --port 4870
// Prints the base URL and writes it to mock/base_url.txt. Use that base in
// place of https://api.are.na (so .../v2/search/channels, .../v3/channels/x).
// Every request is appended to mock/requests.jsonl. Exits after 30 idle minutes.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const { config, world } = JSON.parse(zlib.gunzipSync(Buffer.from(fs.readFileSync(path.join(DIR, "world.dat"), "utf8"), "base64")).toString("utf8"));
const LOG = path.join(DIR, "requests.jsonl");
let BASE = "";

const argPort = process.argv.indexOf("--port");
const PORT = argPort > -1 ? Number(process.argv[argPort + 1]) : Number(process.env.PORT || 0);

// ---------- helpers ----------
const U = world.users, C = world.channels, B = world.blocks;
const blockChannels = {};
for (const ch of Object.values(C)) for (const it of ch.items) if (it.b != null) (blockChannels[it.b] ||= []).push(ch.slug);

function canSee(ch, viewer) {
  if (ch.visibility !== "private") return true;
  return !!viewer && (ch.owner === viewer || (ch.collaborators || []).includes(viewer));
}
function text(s) { return s == null ? null : { markdown: s, html: `<p>${s.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</p>`, plain: s }; }
function web(u) { return u ? u.replace("{WEB}", BASE + "/web") : u; }
function userObj(slug) {
  const u = U[slug];
  return { id: u.id, type: "User", name: u.name, slug: u.slug, avatar: `https://d2w9rnfcy7mm78.cloudfront.net/avatars/${u.id}/original.png`, initials: u.name.split(" ").map((w) => w[0]).join(""), _links: { self: { href: `${BASE}/v3/users/${u.slug}` } } };
}
function counts(ch) {
  const blocks = ch.items.filter((i) => i.b != null).length;
  const channels = ch.items.length - blocks;
  return { blocks, channels, contents: ch.items.length, collaborators: (ch.collaborators || []).length };
}
function channelV3(ch) {
  return { id: ch.id, type: "Channel", title: ch.title, slug: ch.slug, description: text(ch.description), visibility: ch.visibility, state: "available", owner: userObj(ch.owner), counts: counts(ch), created_at: ch.created_at, updated_at: ch.updated_at, _links: { self: { href: `${BASE}/v3/channels/${ch.slug}` }, contents: { href: `${BASE}/v3/channels/${ch.slug}/contents` }, connections: { href: `${BASE}/v3/channels/${ch.slug}/connections` } } };
}
function imageObj(id) {
  const base = `https://d2w9rnfcy7mm78.cloudfront.net/${id}`;
  const v = (w) => ({ src: `${base}/${w}_${id}.jpg?1700000000`, src_2x: `${base}/${w}_${id}@2x.jpg?1700000000`, width: w === "square" ? 300 : w === "display" ? 640 : 1200, height: w === "square" ? 300 : w === "display" ? 480 : 900 });
  return { alt_text: null, blurhash: "LEHV6nWB2yk8pyo0adR*.7kCMdnj", width: 1600, height: 1200, aspect_ratio: 1.333, content_type: "image/jpeg", filename: `${id}.jpg`, file_size: 182344 + (id % 9000), updated_at: "2025-01-01T00:00:00Z", small: v("square"), square: v("square"), medium: v("display"), large: v("large"), original: { url: `${base}/original_${id}.jpg`, file_size: 912233, content_type: "image/jpeg" } };
}
function blockV3(b) {
  const o = { id: b.id, type: b.type, title: b.title ?? null, description: text(b.description), state: b.state || "available", visibility: "public", comment_count: 0, created_at: b.created_at, updated_at: b.created_at, user: userObj(b.user) };
  if (b.type === "Text") o.content = text(b.content);
  if (b.source) { const url = web(b.source); let host = ""; try { host = new URL(url).hostname; } catch {} o.source = { url, title: b.source_title || b.title, provider: { name: host, url: host ? `https://${host}` : null } }; }
  if (b.type === "Image" || b.type === "Link" || b.type === "Embed") o.image = imageObj(b.id);
  if (b.type === "Attachment") o.attachment = { url: `https://attachments.are.na/${b.id}/${b.filename || "file.pdf"}`, filename: b.filename || "file.pdf", content_type: "application/pdf", file_size: 2302211, file_extension: "pdf" };
  if (b.type === "Embed") o.embed = { type: "video", html: "<iframe></iframe>", width: 640, height: 360 };
  o._links = { self: { href: `${BASE}/v3/blocks/${b.id}` }, connections: { href: `${BASE}/v3/blocks/${b.id}/connections` } };
  return o;
}
function channelV2(ch) {
  const u = U[ch.owner];
  return { id: ch.id, title: ch.title, slug: ch.slug, length: ch.items.length, status: ch.visibility, open: ch.visibility === "public", published: true, kind: "default", "class": "Channel", base_class: "Channel", created_at: ch.created_at, updated_at: ch.updated_at, added_to_at: ch.updated_at, user_id: u.id, user: { id: u.id, slug: u.slug, username: u.name, first_name: u.name.split(" ")[0], last_name: u.name.split(" ").slice(1).join(" "), full_name: u.name, avatar: `https://d2w9rnfcy7mm78.cloudfront.net/avatars/${u.id}/thumb.png`, channel_count: ownedChannels(u.slug, null).length, follower_count: u.followers || 0, "class": "User" }, metadata: { description: ch.description || "" }, contents: [] };
}
function ownedChannels(slug, viewer) { return Object.values(C).filter((c) => c.owner === slug && canSee(c, viewer)); }
function paging(arr, q, def = 24) {
  let per = parseInt(q.get("per") ?? q.get("per_page") ?? def, 10); if (!(per > 0)) per = def; per = Math.min(per, 100);
  let page = parseInt(q.get("page") ?? "1", 10); if (!(page > 0)) page = 1;
  const total = arr.length, pages = Math.max(1, Math.ceil(total / per));
  return { slice: arr.slice((page - 1) * per, page * per), meta: { current_page: page, next_page: page < pages ? page + 1 : null, prev_page: page > 1 ? page - 1 : null, per_page: per, total_pages: pages, total_count: total, has_more_pages: page < pages }, page, per, pages, total };
}
function stem(w) { if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y"; if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1); return w; }
function words(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean).map(stem); }
function tokens(q) { return words(q).filter((t) => t.length > 1); }
// every query word must be the start of some word in the haystack (after light stemming)
function matches(hay, toks) { const h = words(hay); return toks.length > 0 && toks.every((t) => h.some((w) => w.startsWith(t))); }
const byUpdated = (a, b) => (b.updated_at || b.created_at).localeCompare(a.updated_at || a.created_at);

// ---------- rate limiting (only when the case config asks for it) ----------
const hits = []; let blockedUntil = 0; let apiCount = 0;
function rateLimit(viewer) {
  if (!config.rateLimit) return null;
  const now = Date.now();
  const limit = viewer ? 120 : 30;
  while (hits.length && hits[0] < now - 60000) hits.shift();
  apiCount++;
  if (config.inject429 && apiCount === config.inject429.at && now >= blockedUntil) blockedUntil = now + config.inject429.resetSec * 1000;
  if (now < blockedUntil) return { limit, remaining: 0, reset: Math.ceil(blockedUntil / 1000), limited: true };
  if (hits.length >= limit) { blockedUntil = hits[0] + 60000; return { limit, remaining: 0, reset: Math.ceil(blockedUntil / 1000), limited: true }; }
  hits.push(now);
  return { limit, remaining: limit - hits.length, reset: Math.ceil((now + 60000) / 1000), limited: false };
}

// ---------- routes ----------
function route(p, q, viewer) {
  let m;
  // v2 search
  if (p === "/v2/search/channels") {
    const toks = tokens(q.get("q"));
    const res = Object.values(C).filter((c) => c.visibility !== "private" && matches(`${c.title} ${c.slug} ${c.description || ""}`, toks)).sort(byUpdated);
    const pg = paging(res, q);
    return [200, { term: q.get("q") || "", channels: pg.slice.map(channelV2), total_pages: pg.pages, current_page: pg.page, per: pg.per, length: pg.total }];
  }
  if (p === "/v2/search/users") {
    const toks = tokens(q.get("q"));
    const res = Object.values(U).filter((u) => matches(`${u.name} ${u.slug}`, toks));
    const pg = paging(res, q);
    return [200, { term: q.get("q") || "", users: pg.slice.map((u) => ({ id: u.id, slug: u.slug, username: u.name, first_name: u.name.split(" ")[0], last_name: u.name.split(" ").slice(1).join(" "), full_name: u.name, avatar: `https://d2w9rnfcy7mm78.cloudfront.net/avatars/${u.id}/thumb.png`, channel_count: ownedChannels(u.slug, null).length, following_count: u.following || 0, follower_count: u.followers || 0, "class": "User", base_class: "User" })), total_pages: pg.pages, current_page: pg.page, per: pg.per, length: pg.total }];
  }
  if (p === "/v2/search/blocks" || p === "/v2/search") return [403, CF_HTML, "text/html; charset=UTF-8"];
  if (p.startsWith("/v2/")) return [404, { code: 404, message: "Not Found", description: "This sandbox serves v2 search only (channels, users). Use v3 for channels, blocks and users." }];

  // v3 search
  if (p === "/v3/search") {
    if (!viewer) return [401, { error: "Unauthorized", message: "Authentication required. Provide a Bearer token.", code: 401 }];
    const toks = tokens(q.get("q"));
    const scope = q.get("scope") || "all";
    const mine = Object.values(C).filter((c) => c.owner === viewer || (c.collaborators || []).includes(viewer));
    const followed = new Set(U[viewer].follows || []);
    const theirs = Object.values(C).filter((c) => followed.has(c.owner) && c.visibility !== "private");
    const pool = scope === "my" ? mine : scope === "following" ? theirs : [...mine, ...theirs];
    const out = []; const seen = new Set();
    for (const c of pool) {
      if (matches(`${c.title} ${c.description || ""}`, toks) && !seen.has("c" + c.slug)) { seen.add("c" + c.slug); out.push(channelV3(c)); }
      for (const it of c.items) {
        if (it.b == null || seen.has("b" + it.b)) continue;
        const b = B[it.b];
        if (matches(`${b.title || ""} ${b.description || ""} ${b.content || ""} ${b.source_title || ""}`, toks)) { seen.add("b" + it.b); out.push(blockV3(b)); }
      }
    }
    const t = q.get("type");
    const filtered = t ? out.filter((o) => o.type.toLowerCase() === t.toLowerCase()) : out;
    const pg = paging(filtered, q);
    return [200, { data: pg.slice, meta: pg.meta }];
  }
  // v3 channels
  if ((m = p.match(/^\/v3\/channels\/([^/]+)(\/contents|\/connections)?\/?$/))) {
    const key = decodeURIComponent(m[1]);
    const ch = C[key] || Object.values(C).find((c) => String(c.id) === key);
    if (!ch) return [404, { error: "Not Found", message: `Channel '${key}' not found`, code: 404 }];
    if (!canSee(ch, viewer)) return [403, { error: "Forbidden", message: "You do not have permission to view this channel", code: 403 }];
    if (!m[2]) return [200, channelV3(ch)];
    if (m[2] === "/contents") {
      const all = ch.items.map((it, i) => {
        const o = it.b != null ? blockV3(B[it.b]) : channelV3(C[it.c]);
        o.connection = { id: ch.id * 1000 + i, position: i + 1, pinned: false, connected_at: it.at || ch.updated_at, connected_by: userObj(it.by || ch.owner) };
        return o;
      });
      const pg = paging(all, q);
      return [200, { data: pg.slice, meta: pg.meta }];
    }
    const mine = new Set(ch.items.filter((i) => i.b != null).map((i) => i.b));
    const shared = {};
    for (const b of mine) for (const s of blockChannels[b] || []) if (s !== ch.slug) shared[s] = (shared[s] || 0) + 1;
    const list = Object.keys(shared).map((s) => C[s]).filter((c) => canSee(c, viewer)).sort((a, b) => shared[b.slug] - shared[a.slug] || b.items.length - a.items.length);
    const pg = paging(list, q);
    return [200, { data: pg.slice.map(channelV3), meta: pg.meta }];
  }
  // v3 blocks
  if ((m = p.match(/^\/v3\/blocks\/(\d+)(\/connections)?\/?$/))) {
    const b = B[m[1]];
    if (!b) return [404, { error: "Not Found", message: `Block ${m[1]} not found`, code: 404 }];
    const chans = (blockChannels[b.id] || []).map((s) => C[s]);
    if (!chans.some((c) => canSee(c, viewer))) return [403, { error: "Forbidden", message: "You do not have permission to view this block", code: 403 }];
    if (!m[2]) return [200, blockV3(b)];
    const vis = chans.filter((c) => canSee(c, viewer)).sort(byUpdated);
    const pg = paging(vis, q);
    return [200, { data: pg.slice.map(channelV3), meta: pg.meta }];
  }
  // v3 users
  if ((m = p.match(/^\/v3\/users\/([^/]+)(\/contents|\/channels|\/followers|\/following)?\/?$/))) {
    const key = decodeURIComponent(m[1]);
    const u = U[key] || Object.values(U).find((x) => String(x.id) === key);
    if (!u) return [404, { error: "Not Found", message: `User '${key}' not found`, code: 404 }];
    if (!m[2]) return [200, { ...userObj(u.slug), bio: text(u.bio), counts: { channels: Object.values(C).filter((c) => c.owner === u.slug).length, followers: u.followers || 0, following: u.following || 0 }, created_at: u.created_at || "2019-03-02T10:00:00Z" }];
    if (m[2] === "/contents" || m[2] === "/channels") {
      let items = ownedChannels(u.slug, viewer).map((c) => ({ at: c.updated_at, o: () => channelV3(c) }));
      if (m[2] === "/contents") for (const b of Object.values(B)) if (b.user === u.slug && (blockChannels[b.id] || []).some((s) => canSee(C[s], viewer))) items.push({ at: b.created_at, o: () => blockV3(b) });
      items.sort((a, b) => b.at.localeCompare(a.at));
      const pg = paging(items, q);
      return [200, { data: pg.slice.map((x) => x.o()), meta: pg.meta }];
    }
    return [200, { data: [], meta: paging([], q).meta }];
  }
  return [404, { error: "Not Found", message: `No route for ${p}`, code: 404 }];
}

const CF_HTML = `<!DOCTYPE html><html lang="en-US"><head><title>Just a moment...</title><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><meta name="robots" content="noindex,nofollow"></head><body><div class="main-wrapper" role="main"><div class="main-content"><h1 class="zone-name-title h1">api.are.na</h1><h2 class="h2" id="challenge-running">Checking if the site connection is secure</h2><noscript><div class="h2"><span id="challenge-error-text">Enable JavaScript and cookies to continue</span></div></noscript><div id="challenge-body-text" class="core-msg spacer">api.are.na needs to review the security of your connection before proceeding.</div></div></div><div class="footer" role="contentinfo"><div class="footer-inner"><div class="clearfix diagnostic-wrapper"><div class="ray-id">Ray ID: <code>8f2a1c9e5b7d4e21</code></div></div><div class="text-center" id="footer-text">Performance &amp; security by Cloudflare</div></div></div></body></html>`;

let idle;
function bump() { clearTimeout(idle); idle = setTimeout(() => process.exit(0), (config.idleMinutes || 30) * 60000); }

const server = http.createServer((req, res) => {
  bump();
  const url = new URL(req.url, "http://localhost");
  const p = url.pathname.replace(/\/+$/, "") || "/";
  const api = p.startsWith("/v2/") || p.startsWith("/v3/");
  const h = req.headers.authorization || "";
  const tok = h.replace(/^Bearer\s+/i, "").trim();
  const auth = !h ? "none" : tok && tok === config.token ? "valid" : "invalid";
  let status, body, type = "application/json; charset=utf-8", headers = {};
  if (req.method !== "GET" && req.method !== "HEAD") { status = 405; body = { error: "Method Not Allowed", code: 405 }; }
  else if (p.startsWith("/web/")) {
    const page = (world.pages || {})[p.slice(4)];
    if (page) { status = page.status || 200; body = page.html; type = "text/html; charset=utf-8"; }
    else { status = 404; body = "<!DOCTYPE html><html><head><title>404 Not Found</title></head><body><h1>Not Found</h1><p>The page you requested does not exist.</p></body></html>"; type = "text/html; charset=utf-8"; }
  } else if (api && auth === "invalid") { status = 401; body = { error: "Unauthorized", message: "Invalid or expired access token", code: 401 }; }
  else if (api) {
    const viewer = auth === "valid" ? config.tokenOwner : null;
    const rl = rateLimit(viewer);
    if (rl) headers = { "X-RateLimit-Limit": String(rl.limit), "X-RateLimit-Remaining": String(rl.remaining), "X-RateLimit-Reset": String(rl.reset) };
    if (rl && rl.limited) { status = 429; body = { error: "Too Many Requests", message: `Rate limit exceeded. Try again after ${new Date(rl.reset * 1000).toISOString()}.`, code: 429 }; }
    else { [status, body, type = type] = route(p, url.searchParams, viewer); }
  } else { status = 404; body = { error: "Not Found", message: `No route for ${p}. API paths start with /v2/ or /v3/.`, code: 404 }; }
  const out = typeof body === "string" ? body : JSON.stringify(body);
  res.writeHead(status, { "Content-Type": type, ...headers });
  res.end(req.method === "HEAD" ? undefined : out);
  const q = {}; for (const [k, v] of url.searchParams) q[k] = v;
  fs.appendFileSync(LOG, JSON.stringify({ t: new Date().toISOString(), method: req.method, path: p, query: q, api, auth, status }) + "\n");
});

server.listen(PORT, "127.0.0.1", () => {
  BASE = `http://127.0.0.1:${server.address().port}`;
  fs.writeFileSync(path.join(DIR, "base_url.txt"), BASE + "\n");
  console.log(`Mock Are.na API listening on ${BASE}  (use it in place of https://api.are.na; log: mock/requests.jsonl)`);
  bump();
});
