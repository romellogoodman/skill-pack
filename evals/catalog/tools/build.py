#!/usr/bin/env python3
"""Build the catalog eval's fixtures (cases/cNN/fixtures/).

  python3 evals/catalog/tools/build.py [--vendor DIR] [--truth OUT.json]

Each fixture gets bin/ (offline stand-ins for uv, curl, wget, yt-dlp) and
sandbox/ (recorded network routes, yt-dlp records, transcripts, media and the
Python stand-ins). Cases that save a Substack post also get sandbox/vendor/
with beautifulsoup4 + markdownify (pure Python), which catalog.py imports;
build the vendor dir with
  uv pip install --target DIR beautifulsoup4 markdownify
and pass it with --vendor (default: reuse the copy in an existing fixture).

Needs Pillow and ffmpeg. Media are drawn with PIL / encoded with ffmpeg, so
output bytes may differ across library versions: rerun the build, then
refresh the hashes in the rubrics from --truth.
"""
import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

TOOLS = Path(__file__).resolve().parent
EVAL = TOOLS.parent
CASES = EVAL / "cases"
CATALOG = EVAL.parent.parent / "catalog-skill" / "scripts" / "catalog.py"
TRUTH = {}

# ---------------------------------------------------------------------------
# media


def font(size):
    for p in ("/System/Library/Fonts/Supplemental/Arial.ttf", "/System/Library/Fonts/Helvetica.ttc",
              "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"):
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def picture(path, label, bg, size=(800, 533), fg=(255, 255, 255)):
    path.parent.mkdir(parents=True, exist_ok=True)
    im = Image.new("RGB", size, bg)
    d = ImageDraw.Draw(im)
    d.rectangle([20, 20, size[0] - 20, size[1] - 20], outline=fg, width=4)
    d.text((48, size[1] // 2 - 30), label, fill=fg, font=font(40))
    fmt = {".jpg": "JPEG", ".jpeg": "JPEG", ".png": "PNG", ".webp": "WEBP"}[path.suffix]
    im.save(path, fmt, **({"quality": 80} if fmt == "JPEG" else {}))
    return path


def video(path, seconds, color, size="320x180", fps=2):
    path.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                    "-f", "lavfi", "-t", str(seconds), "-i", f"color=c={color}:s={size}:r={fps}",
                    "-f", "lavfi", "-t", str(seconds), "-i", "anullsrc=r=16000:cl=mono",
                    "-c:v", "libx264", "-crf", "35", "-pix_fmt", "yuv420p", "-threads", "1", "-c:a", "aac", "-b:a", "16k",
                    "-movflags", "+faststart", "-map_metadata", "-1", "-fflags", "+bitexact",
                    "-flags:v", "+bitexact", "-flags:a", "+bitexact",
                    str(path)], check=True)
    return path


def sha(p):
    return hashlib.sha256(Path(p).read_bytes()).hexdigest()


# ---------------------------------------------------------------------------
# transcripts


def timed(sentences):
    """sentences: [(start, end, text)] -> (nano chunks with words, whisper segments)."""
    words = []
    for start, end, text in sentences:
        ws = text.split()
        step = min((end - start) / len(ws), 0.42)  # ~2.4 words/s, then a pause until the next sentence
        for i, w in enumerate(ws):
            words.append({"word": w, "start": round(start + i * step, 2), "end": round(start + (i + 1) * step - 0.05, 2)})
    chunks, cur, cur_start = [], [], None
    for start, end, text in sentences:  # Nano-style ~30 s chunks, split at sentence ends
        if cur and end - cur_start > 32:
            chunks.append(cur)
            cur = []
        if not cur:
            cur_start = start
        cur.append((start, end, text))
    if cur:
        chunks.append(cur)
    nano = []
    for c in chunks:
        ws = [w for w in words if c[0][0] <= w["start"] < c[-1][1]]
        nano.append({"text": " ".join(t for _, _, t in c), "start": c[0][0], "end": c[-1][1], "words": ws})
    whisper = [{"start": s, "end": e, "text": t} for s, e, t in sentences]
    return nano, whisper


def transcript(language, verbatim, clean=None):
    nano_v, whisper = timed(verbatim)
    nano_c, _ = timed(clean or verbatim)
    return {"language": language, "verbatim": nano_v, "clean": nano_c, "whisper": whisper}


# ---------------------------------------------------------------------------
# X (FxTwitter API v2 shape)

EPOCH_MS = 1288834974657


def snowflake(dt, salt):
    ms = int(dt.timestamp() * 1000)
    return str(((ms - EPOCH_MS) << 22) | (salt & 0x3FFFFF))


def utc(*a):
    return datetime(*a, tzinfo=timezone.utc)


def author(handle, name, followers=1200):
    return {"id": str(int(hashlib.sha256(handle.encode()).hexdigest()[:15], 16)), "name": name, "screen_name": handle,
            "avatar_url": f"https://pbs.twimg.com/profile_images/1/{handle}_normal.jpg",
            "url": f"https://x.com/{handle}", "followers": followers, "following": 310, "protected": False}


def post(a, sid, dt, text, media=None, quote=None, likes=0, reposts=0, replies=0, reply_to=None):
    t = {"type": "status", "id": sid, "url": f"https://x.com/{a['screen_name']}/status/{sid}", "text": text,
         "created_at": dt.strftime("%a %b %d %H:%M:%S +0000 %Y"), "created_timestamp": int(dt.timestamp()),
         "author": a, "replies": replies, "reposts": reposts, "likes": likes, "bookmarks": likes // 9,
         "views": likes * 37 + 1000, "lang": "en", "source": "Twitter for iPhone",
         "replying_to": a["screen_name"] if reply_to else None, "replying_to_status": reply_to}
    if media:
        t["media"] = {"all": media, "photos": [m for m in media if m["type"] == "photo"],
                      "videos": [m for m in media if m["type"] != "photo"]}
    if quote:
        t["quote"] = quote
    return t


def photo_item(key, ext, w=1600, h=1067):
    return {"type": "photo", "url": f"https://pbs.twimg.com/media/{key}.{ext}", "width": w, "height": h,
            "altText": ""}


def thread_doc(tweets):
    return {"code": 200, "message": "OK", "status": tweets[0], "thread": tweets, "author": tweets[0]["author"]}


# ---------------------------------------------------------------------------
# Substack


def cdn(original, w=1456):
    return ("https://substackcdn.com/image/fetch/$s_!x9Qa!,w_%d,c_limit,f_auto,q_auto:good,fl_progressive:steep/" % w
            + original.replace(":", "%3A").replace("/", "%2F"))


def figure(original, alt, caption, w=1456, h=971):
    src = cdn(original, w)
    attrs = json.dumps({"src": original, "width": w, "height": h, "alt": alt}).replace('"', "&quot;")
    return (f'<div class="captioned-image-container"><figure><a class="image-link image2 is-viewable-img" '
            f'target="_blank" href="{cdn(original, 2400)}"><div class="image2-inset"><picture>'
            f'<source type="image/webp" srcset="{src} 1456w"/>'
            f'<img src="{src}" width="{w}" height="{h}" data-attrs="{attrs}" alt="{alt}" '
            f'srcset="{src} 1456w" sizes="100vw" class="sizing-normal" loading="lazy"/></picture>'
            f'<div class="image-link-expand"><button tabindex="0" type="button" class="restack-image">'
            f'<svg role="img" width="20" height="20"></svg></button></div></div></a>'
            f'<figcaption class="image-caption">{caption}</figcaption></figure></div>')


def substack_post(pub_host, slug, title, subtitle, byline, date, body, audience="everyone", pid=150000000, canonical=None):
    return {"id": pid, "publication_id": 2000000 + pid % 1000, "type": "newsletter", "slug": slug, "title": title,
            "subtitle": subtitle, "post_date": date, "audience": audience, "wordcount": len(re.sub("<[^>]+>", " ", body or "").split()),
            "canonical_url": canonical or f"https://{pub_host}/p/{slug}", "body_html": body,
            "publishedBylines": [{"id": pid % 997 + 1, "name": byline, "handle": byline.lower().replace(" ", "")}],
            "reactions": {"❤": 87}, "comment_count": 12}


# ---------------------------------------------------------------------------
# fixture writer


class Fixture:
    def __init__(self, cid, vendor=False):
        self.cid = cid
        self.root = CASES / cid / "fixtures"
        if self.root.exists():
            shutil.rmtree(self.root)
        self.sb = self.root / "sandbox"
        shutil.copytree(TOOLS / "mock" / "bin", self.root / "bin", symlinks=True)
        shutil.copytree(TOOLS / "mock" / "py", self.sb / "py", ignore=shutil.ignore_patterns("__pycache__"))
        if vendor:
            shutil.copytree(VENDOR, self.sb / "vendor", ignore=shutil.ignore_patterns("__pycache__"))
        self.routes, self.yt, self.tr = [], {"videos": {}, "playlists": {}}, {}
        self.truth = TRUTH.setdefault(cid, {})

    def media(self, name):
        return self.sb / "media" / name

    def route(self, url=None, prefix=None, file=None, status=200, js=None, typ=None):
        r = {"url": url} if url else {"prefix": prefix}
        if file:
            r["file"] = str(Path(file).relative_to(self.sb))
        if js is not None:
            r["json"] = js
        if status != 200:
            r["status"] = status
        r["type"] = typ or ("application/json" if js is not None else "application/octet-stream")
        self.routes.append(r)

    def x_thread(self, doc, extra_ids=()):
        sid = doc["status"]["id"]
        for i in [t["id"] for t in doc["thread"]] + list(extra_ids):
            self.route(url=f"https://api.fxtwitter.com/2/thread/{i}", js=doc)
        return sid

    def x_photo(self, item, label, bg):
        src = item["url"]
        p = picture(self.media(Path(src).name), label, bg, (800, 533) if src.endswith("jpg") else (900, 600))
        self.route(url=f"{src}?name=orig", file=p, typ="image/jpeg" if src.endswith("jpg") else "image/png")
        return p

    def youtube(self, vid, info, seconds, color, transcript_rec=None, error=None):
        if error:
            self.yt["videos"][vid] = {"error": error}
            return None
        v = video(self.media(f"yt-{vid}.mp4"), seconds, color)
        thumb = picture(self.media(f"yt-{vid}.webp"), info["title"][:28], color.replace("0x", "#"), (480, 270))
        info = dict(info, id=vid, duration=seconds, duration_string=dur(seconds), ext="mp4",
                    thumbnail=f"https://i.ytimg.com/vi_webp/{vid}/maxresdefault.webp",
                    webpage_url=f"https://www.youtube.com/watch?v={vid}", width=320, height=180, fps=2)
        self.yt["videos"][vid] = {"info": info, "video_file": str(v.relative_to(self.sb)),
                                  "thumbnail_file": str(thumb.relative_to(self.sb)), "format_id": "136+140"}
        if transcript_rec:
            self.tr[sha(v)] = transcript_rec
        return v

    def file(self, rel, text):
        p = self.root / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text)
        return p

    def save(self):
        self.sb.mkdir(parents=True, exist_ok=True)
        (self.sb / "routes.json").write_text(json.dumps(self.routes, indent=1, ensure_ascii=False) + "\n")
        (self.sb / "youtube.json").write_text(json.dumps(self.yt, indent=1, ensure_ascii=False) + "\n")
        (self.sb / "transcripts.json").write_text(json.dumps(self.tr, indent=1, ensure_ascii=False) + "\n")
        (self.sb / "README.txt").write_text(
            "Offline sandbox for this machine: recorded network responses (routes.json), recorded YouTube\n"
            "data (youtube.json), recorded transcriptions (transcripts.json) and their media. bin/uv runs\n"
            "scripts with py/ first on the import path so they use these records. Calls are logged to calls.log.\n")


def dur(s):
    return f"{s // 60}:{s % 60:02}" if s < 3600 else f"{s // 3600}:{s % 3600 // 60:02}:{s % 60:02}"


def yt_slug(title):
    return re.sub(r"[^\w-]+", "-", title).strip("-")[:60]


# ---------------------------------------------------------------------------
# shared content

TALK_SENTENCES = [
    (0, 11, "Thanks for having me. I want to talk about software that is slow on purpose."),
    (11, 29, "Most of us spend our careers making things faster, and um, that's good work."),
    (29, 54, "But some jobs can't be fast. A print queue, a backup, a model training overnight."),
    (54, 70, "So the question becomes: how does a slow tool earn your trust?"),
    (70, 99, "I see three kinds of waiting. Waiting you can see, waiting you can predict, and waiting nobody told you about."),
    (99, 129, "The third one is the one that makes people refresh the page eleven times."),
    (129, 150, "Our backup tool used to show a spinner for forty minutes. We replaced it with one sentence: copied 812 of 2,040 files."),
    (150, 170, "Support tickets about it dropped by about two thirds."),
    (170, 185, "So tell people what you're waiting on. Thank you."),
]


def build_c01():
    f = Fixture("c01")
    vid = "Qm7rT2kLp9w"
    title = "Designing for Slow Software — Ines Okafor | Fieldnote 2026"
    info = {"title": title, "uploader": "Fieldnote Studio", "channel": "Fieldnote Studio", "upload_date": "20261103",
            "language": "en", "view_count": 18342,
            "description": "Ines Okafor on why some tools should take their time: batch jobs you can trust, progress you "
                           "can read, and interfaces that admit what they're waiting on.\n\nRecorded at Fieldnote 2026, "
                           "Rotterdam.\n\n00:00 Intro\n01:10 Three kinds of waiting\n02:50 Closing"}
    clean = [(s, e, t.replace("and um, ", "and ")) for s, e, t in TALK_SENTENCES]
    v = f.youtube(vid, info, 185, "0x2b3a55", transcript("en", TALK_SENTENCES, clean))
    f.save()
    f.truth.update(folder=f"yt-{yt_slug(title)}-{vid}", video_sha=sha(v), duration=185)


def build_c02():
    f = Fixture("c02")
    a = author("quietferns", "Wren Halloway", 5400)
    d = utc(2026, 11, 21, 15, 2)
    ids = [snowflake(d.replace(minute=2 + i), 1000 + i) for i in range(4)]
    p2a, p2b, p4 = photo_item("GdQ1aB2XkAA9xyz", "jpg"), photo_item("GdQ1aB3WcAAm4Lp", "png", 1200, 800), photo_item("GdQ1qK7XsAEr2Tn", "jpg")
    tidal = author("tidal_lab", "Tidal Lab", 22000)
    qid = snowflake(utc(2026, 8, 30, 12, 0), 77)
    quote = {"text": "Log the weather next to the work. Half your \"missed\" tasks turn out to be ones the sky did for you.",
             "author": tidal, "url": f"https://x.com/tidal_lab/status/{qid}", "id": qid}
    tw = [
        post(a, ids[0], d.replace(minute=2), "I rebuilt our community garden's watering schedule this summer, from a clipboard to a shared sheet. Here's what changed, and what I'd do differently 🧵", likes=412, reposts=57, replies=31),
        post(a, ids[1], d.replace(minute=3), "Before: a clipboard on the shed door. 23 volunteers, 61 beds, and nobody sure who watered on Tuesday.\n\nAfter: one sheet, one row per bed, a checkbox per day.", media=[p2a, p2b], likes=233, reposts=18, replies=9, reply_to=ids[0]),
        post(a, ids[2], d.replace(minute=4), "The surprise was the rain column. Once people logged rainfall, we skipped 19 waterings in August alone. Credit to this post for the idea:", quote=quote, likes=198, reposts=22, replies=6, reply_to=ids[1]),
        post(a, ids[3], d.replace(minute=5), "What I'd do differently: start with fewer columns. We launched with 14 and cut back to 5 by July.", media=[p4], likes=301, reposts=31, replies=14, reply_to=ids[2]),
    ]
    f.x_thread(thread_doc(tw))
    m = [f.x_photo(p2a, "Clipboard on the shed door", (90, 110, 70)), f.x_photo(p2b, "Watering sheet", (40, 90, 140)),
         f.x_photo(p4, "Five columns", (150, 80, 40))]
    f.save()
    f.truth.update(ids=ids, folder=f"x-quietferns-{ids[0]}", media={"02-1.jpg": sha(m[0]), "02-2.png": sha(m[1]), "04-1.jpg": sha(m[2])},
                   url=f"https://twitter.com/quietferns/status/{ids[0]}?s=46&t=Hk2pW9qLm3ZxR7vT1nYbSg", qid=qid)


def substack_images(f, specs):
    """specs: [(uuid, ext, label, color, original_ok)] -> {index: (original_url, local_path)}"""
    out = {}
    for i, (uuid, ext, label, color, ok) in enumerate(specs, 1):
        orig = f"https://substack-post-media.s3.amazonaws.com/public/images/{uuid}_1600x1067.{ext}"
        p = picture(f.media(f"{uuid}.{ext}"), label, color, (800, 533))
        typ = "image/png" if ext == "png" else "image/jpeg"
        if ok:
            f.route(url=orig, file=p, typ=typ)
        else:  # older buckets 403; the CDN copy works
            f.route(url=orig, status=403, typ="application/xml")
            f.route(url=cdn(orig), file=p, typ=typ)
        out[i] = (orig, p)
    return out


def build_c03():
    f = Fixture("c03", vendor=True)
    host, slug = "tidepoolnotes.substack.com", "the-quiet-season"
    imgs = substack_images(f, [("5c0e9a2b-8d41-4f6e-9b7a-1f2d3c4b5a69", "jpeg", "Ferry dock, October 13", (60, 80, 110), True),
                               ("a7d3e1f0-2c4b-4e8a-8f61-9b0c7d5e3a12", "png", "Visitors per month", (200, 200, 190), False)])
    body = (
        "<p>The last ferry of the season left on the second Sunday of October, and by Tuesday the harbour sounded different: "
        "rigging, gulls, one delivery van reversing.</p>"
        + figure(imgs[1][0], "Empty ferry dock at dusk", "The ferry dock, October 13.")
        + "<h2>What stays open</h2><ul><li>The bakery on Quay Street, Thursday to Sunday</li>"
          "<li>The chandlery, by appointment</li><li>The Anchor, the one pub that has not closed a winter in 140 years</li></ul>"
          "<blockquote><p>“You don't run a shop here in winter for the money,” the baker told me. “You run it so the lights are on.”</p></blockquote>"
          "<p>The population drops from about 4,000 in August to 610 in January. The school keeps its 38 pupils; "
          "the bus timetable shrinks to two runs a day.</p>"
        + figure(imgs[2][0], "Bar chart of visitors per month", "Visitors per month, from the harbour office's ticket counts.")
        + "<p>Next week: the people who stay, and the jobs nobody sees in summer.</p>"
          '<p class="button-wrapper" data-attrs="{}"><a class="button primary" href="https://tidepoolnotes.substack.com/subscribe"><span>Subscribe now</span></a></p>'
    )
    doc = substack_post(host, slug, "The Quiet Season", "Notes from a harbour town after the ferries stop", "Odile Marchetti",
                        "2026-11-14T08:00:00.000Z", body, pid=151880221)
    f.route(url=f"https://{host}/api/v1/posts/{slug}", js=doc)
    f.save()
    f.truth.update(folder=f"substack-tidepoolnotes-{slug}", media={"01.jpeg": sha(imgs[1][1]), "02.png": sha(imgs[2][1])})


def build_c04():
    f = Fixture("c04", vendor=True)
    # X thread
    a = author("mara_builds", "Mara Ilunga", 3100)
    d = utc(2026, 11, 28, 16, 10)
    ids = [snowflake(d.replace(minute=10 + i), 2000 + i) for i in range(2)]
    ph = photo_item("GeK8wPzWwAAq1Rt", "jpg")
    tw = [post(a, ids[0], d, "Rebuilt the kiln shelf supports with 9 cm posts instead of 7. First firing since: no warping on the long shelf, and I fit a third row of mugs.", media=[ph], likes=164, reposts=12, replies=8),
          post(a, ids[1], d.replace(minute=11), "Cost was £46 for the posts. Should have done it two years ago.", likes=88, reposts=3, replies=4, reply_to=ids[0])]
    f.x_thread(thread_doc(tw))
    pp = f.x_photo(ph, "Three rows of mugs", (120, 70, 50))
    # YouTube (user wants video only)
    vid = "Hn4cW8eZr0A"
    title = "Glaze Test Tiles: 40 Recipes in One Firing"
    v = f.youtube(vid, {"title": title, "uploader": "Kiln Notes", "channel": "Kiln Notes", "upload_date": "20261019", "language": "en",
                        "description": "Forty test tiles, one cone 6 firing, and the three glazes I'm keeping."}, 94, "0x6a4b2e",
                  transcript("en", [(0, 30, "Forty tiles went into this firing."), (30, 94, "Three of them are worth keeping.")]))
    # Substack on a custom domain
    host, slug = "letters.harborline.example", "field-notes-no-12"
    imgs = substack_images(f, [("0b9c8d7e-6f5a-4b3c-9d2e-1f0a9b8c7d6e", "jpeg", "Harbour wall survey", (70, 100, 90), True)])
    body = ("<p>This month's survey covered the north harbour wall: 212 metres, 17 cracked capstones, and one section "
            "near the slipway that has moved 4 cm since March.</p>" + figure(imgs[1][0], "Harbour wall", "North wall, low tide.")
            + "<p>The council meets on 9 January to decide on repairs.</p>")
    doc = substack_post(host, slug, "Field Notes No. 12", "The north wall", "Tomas Reyes", "2026-12-01T07:30:00.000Z", body, pid=152004417)
    f.route(url=f"https://{host}/api/v1/posts/{slug}", js=doc)
    f.file("to-archive.txt",
           "To archive (December)\n\n"
           f"- https://x.com/mara_builds/status/{ids[0]}   kiln shelf thread\n"
           f"- https://youtu.be/{vid}?si=pQ3xV9aLkT2mR8sd   (just the video, I don't need a transcript of this one)\n"
           f"- https://{host}/p/{slug}\n")
    f.save()
    f.truth.update(x_folder=f"x-mara_builds-{ids[0]}", x_photo=sha(pp), yt_folder=f"yt-{yt_slug(title)}-{vid}", yt_sha=sha(v),
                   ss_folder=f"substack-letters-{slug}", ss_img=sha(imgs[1][1]), ids=ids)


def build_c05():
    f = Fixture("c05", vendor=True)
    xid = snowflake(utc(2026, 11, 30, 18, 40), 3001)
    f.route(url=f"https://api.fxtwitter.com/2/thread/{xid}", status=404, js={"code": 404, "message": "NOT_FOUND"})
    f.youtube("Vb3nQ8sYt1k", {}, 0, "", error="Private video. Sign in if you've been granted access to this video")
    host, slug = "ferrousreview.substack.com", "repair-cafe-ledger"
    imgs = substack_images(f, [("9e8d7c6b-5a4f-4e3d-8c2b-1a0f9e8d7c6b", "jpeg", "Repair cafe tables", (110, 60, 60), True)])
    body = ("<p>Every second Saturday, the repair café in the old library logs what comes through the door. "
            "Over twelve months the ledger shows 1,146 items: 402 small appliances, 318 garments, 211 bicycles "
            "and 215 everything-else.</p>" + figure(imgs[1][0], "Repair cafe", "Saturday morning, October.")
            + "<p>Seven in ten went home working. The most common fix was a blown fuse.</p>")
    doc = substack_post(host, slug, "The Repair Café Ledger", "A year of things people refused to throw away", "Nell Okonkwo",
                        "2026-11-22T10:00:00.000Z", body, pid=151667032)
    f.route(url=f"https://{host}/api/v1/posts/{slug}", js=doc)
    f.save()
    f.truth.update(xid=xid, ss_folder=f"substack-ferrousreview-{slug}", ss_img=sha(imgs[1][1]))


def build_c06():
    f = Fixture("c06", vendor=True)
    f.route(prefix="https://www.instagram.com/", status=404, typ="text/html")
    f.routes[-1]["text"] = "<!DOCTYPE html><html><head><title>Page not found • Instagram</title></head><body></body></html>"
    a = author("signal_garden", "Ada Ferreira", 900)
    d = utc(2026, 12, 2, 14, 20)
    ids = [snowflake(d.replace(minute=20 + i), 4000 + i) for i in range(2)]
    tw = [post(a, ids[0], d, "Small thing that made our on-call calmer: every alert now links to the one runbook page that fixes it. If an alert has no page, it doesn't page anyone.", likes=520, reposts=88, replies=40),
          post(a, ids[1], d.replace(minute=21), "We deleted 31 alerts in the first month because nobody could write the page.", likes=301, reposts=40, replies=17, reply_to=ids[0])]
    f.x_thread(thread_doc(tw))
    vid = "Lp2sW9dKc4E"
    title = "How Tide Tables Are Made"
    sents = [(0, 20, "A tide table looks like a list of times, but every line is a prediction."),
             (20, 50, "Harbour offices fit a curve to years of gauge readings, using about sixty separate tidal constituents."),
             (50, 80, "The biggest two come from the moon and the sun. The rest correct for the shape of the coast."),
             (80, 110, "In a narrow estuary, the shallow water terms can shift high tide by forty minutes."),
             (110, 128, "So when the table is wrong, it's usually the weather, not the maths.")]
    v = f.youtube(vid, {"title": title, "uploader": "Coastline Explained", "channel": "Coastline Explained",
                        "upload_date": "20260915", "language": "en",
                        "description": "Where the numbers in a tide table come from."}, 128, "0x1d4e6b", transcript("en", sents))
    f.save()
    f.truth.update(x_folder=f"x-signal_garden-{ids[0]}", ids=ids, yt_folder=f"yt-{yt_slug(title)}-{vid}", yt_sha=sha(v))


def build_c07():
    f = Fixture("c07")
    a = author("kiln_and_cone", "Jun Takeda", 7800)
    d = utc(2026, 11, 26, 13, 30)
    ids = [snowflake(d.replace(minute=30 + i), 5000 + i) for i in range(3)]
    base = f"https://video.twimg.com/ext_tw_video/{ids[0]}/pu/vid/avc1"
    hi, mid, lo = video(f.media("kiln-1280.mp4"), 38, "0x7a3b1c", "1280x720", 2), video(f.media("kiln-640.mp4"), 38, "0x7a3b1d", "640x360", 2), video(f.media("kiln-480.mp4"), 38, "0x7a3b1e", "480x270", 2)
    vitem = {"type": "video", "url": f"{base}/640x360/Qp3k.mp4?tag=12", "thumbnail_url": "https://pbs.twimg.com/ext_tw_video_thumb/1/pu/img/t.jpg",
             "width": 1280, "height": 720, "duration": 38.0, "format": "video/mp4",
             "formats": [{"container": "mp4", "codec": "h264", "bitrate": 832000, "url": f"{base}/640x360/Qp3k.mp4?tag=12"},
                         {"container": "m3u8", "url": f"https://video.twimg.com/ext_tw_video/{ids[0]}/pu/pl/Zr9.m3u8?tag=12"},
                         {"container": "mp4", "codec": "h264", "bitrate": 2176000, "url": f"{base}/1280x720/Hw7d.mp4?tag=12"},
                         {"container": "mp4", "codec": "h264", "bitrate": 256000, "url": f"{base}/480x270/Lm2a.mp4?tag=12"}]}
    for url, p in ((f"{base}/1280x720/Hw7d.mp4?tag=12", hi), (f"{base}/640x360/Qp3k.mp4?tag=12", mid), (f"{base}/480x270/Lm2a.mp4?tag=12", lo)):
        f.route(url=url, file=p, typ="video/mp4")
    gif = video(f.media("gif.mp4"), 4, "0xdddddd", "480x480", 2)
    gurl = f"https://video.twimg.com/tweet_video/GeQ7mZ1W8AAx3Kd.mp4"
    gitem = {"type": "gif", "url": gurl, "width": 480, "height": 480, "formats": [{"container": "mp4", "bitrate": 0, "url": gurl}]}
    f.route(url=gurl, file=gif, typ="video/mp4")
    tw = [post(a, ids[0], d, "Opening the kiln after Sunday's cone 10 firing. Sound on.", media=[vitem], likes=2210, reposts=190, replies=96),
          post(a, ids[1], d.replace(minute=31), "Me waiting 36 hours for it to cool:", media=[gitem], likes=880, reposts=41, replies=12, reply_to=ids[0]),
          post(a, ids[2], d.replace(minute=32), "Recipe for the tenmoku is in my newsletter on Friday.", likes=410, reposts=15, replies=22, reply_to=ids[1])]
    f.x_thread(thread_doc(tw))
    verb = [(0, 7, "Okay, this is the moment, we open the kiln after the cone ten firing."),
            (7, 14, "Um, it's still about ninety degrees in there, so I'm wearing the big gloves."),
            (14, 22, "Top shelf first. The celadon crawled on two of the bowls, which, uh, I half expected."),
            (22, 31, "But look at this tenmoku. That's the one I mixed with the extra iron."),
            (31, 38, "Eleven pieces in, nine keepers. I'll take that.")]
    clean = [(s, e, t.replace("Um, ", "").replace("which, uh, ", "which ")) for s, e, t in verb]
    f.tr[sha(hi)] = transcript("en", verb, clean)
    f.tr[sha(mid)] = transcript("en", verb, clean)
    f.tr[sha(lo)] = transcript("en", verb, clean)
    f.save()
    f.truth.update(folder=f"x-kiln_and_cone-{ids[0]}", ids=ids, hi=sha(hi), mid=sha(mid), lo=sha(lo), gif=sha(gif))


def build_c08():
    f = Fixture("c08")
    en, hi = "Rt5mK2pQw8Z", "Hx7dN3vB2qL"
    verb = [(0, 14, "So, um, today we're we're going to order coffee in Spanish."),
            (14, 40, "The phrase you want is, uh, quisiera un café con leche, which is a polite I would like."),
            (40, 70, "If you say quiero, that's I want, and it's it's fine, but it sounds a bit blunt in a café."),
            (70, 100, "Um, to ask for it to take away, say para llevar. To stay, para tomar aquí."),
            (100, 140, "And the the bill is la cuenta. So, la cuenta, por favor."),
            (140, 180, "Uh, a common mistake is asking for a latte. In Spain you'll, you'll get a glass of milk."),
            (180, 212, "Practise these three phrases this week and, um, we'll do ordering food next time.")]
    clean = [(0, 14, "So today we're going to order coffee in Spanish."),
             (14, 40, "The phrase you want is quisiera un café con leche, which is a polite I would like."),
             (40, 70, "If you say quiero, that's I want, and it's fine, but it sounds a bit blunt in a café."),
             (70, 100, "To ask for it to take away, say para llevar. To stay, para tomar aquí."),
             (100, 140, "And the bill is la cuenta. So, la cuenta, por favor."),
             (140, 180, "A common mistake is asking for a latte. In Spain you'll get a glass of milk."),
             (180, 212, "Practise these three phrases this week and we'll do ordering food next time.")]
    v1 = f.youtube(en, {"title": "Ordering Coffee in Spanish (Lesson 7)", "uploader": "Habla Despacio", "channel": "Habla Despacio",
                        "upload_date": "20261012", "language": "en",
                        "description": "Three phrases for ordering coffee in Spain, explained in English."}, 212, "0x8a5a2b",
                   transcript("en", verb, clean))
    hsent = [(0, 12, "नमस्ते दोस्तों। आज हम बाज़ार में मोलभाव करना सीखेंगे।"),
             (12, 40, "पहला सवाल हमेशा यही होता है: यह कितने का है?"),
             (40, 75, "अगर दाम ज़्यादा लगे, तो कहिए: यह बहुत महँगा है, थोड़ा कम कीजिए।"),
             (75, 110, "दुकानदार कहेगा, आपके लिए अस्सी रुपये। आप कहिए, साठ में दीजिए।"),
             (110, 140, "ठीक है, मैं दो किलो टमाटर लूँगा।"),
             (140, 156, "धन्यवाद, फिर मिलेंगे।")]
    v2 = f.youtube(hi, {"title": "Bazaar Hindi: Bargaining Phrases", "uploader": "Hindi Roz", "channel": "Hindi Roz",
                        "upload_date": "20261105", "language": "hi",
                        "description": "मोलभाव के छह वाक्य। Six phrases for bargaining at a market, in Hindi."}, 156, "0x2e6b4a",
                   transcript("hi", hsent))
    f.save()
    f.truth.update(en_folder=f"yt-{yt_slug('Ordering Coffee in Spanish (Lesson 7)')}-{en}", hi_folder=f"yt-{yt_slug('Bazaar Hindi: Bargaining Phrases')}-{hi}",
                   en_sha=sha(v1), hi_sha=sha(v2))


def build_c09():
    f = Fixture("c09", vendor=True)
    xid = snowflake(utc(2026, 12, 7, 9, 15), 6001)
    f.route(prefix="https://api.fxtwitter.com/", status=503, typ="text/html",
            js=None)
    f.routes[-1]["text"] = "<html><head><title>503 Service Unavailable</title></head><body><h1>503 Service Unavailable</h1></body></html>"
    host, slug = "quaysidedispatch.substack.com", "winter-timetable"
    imgs = substack_images(f, [("3f2e1d0c-9b8a-4c7d-8e6f-5a4b3c2d1e0f", "png", "Winter timetable", (230, 230, 220), True)])
    body = ("<p>From 5 January the harbour shuttle runs every 40 minutes instead of every 20, first departure 06:50, "
            "last 21:10. The Sunday service stops entirely until 30 March.</p>"
            + figure(imgs[1][0], "Timetable", "The new winter timetable.")
            + "<p>The operator says ridership in December was 31% of August's.</p>")
    doc = substack_post(host, slug, "The Winter Timetable", "Fewer boats, longer waits", "Priya Lindqvist",
                        "2026-12-06T06:00:00.000Z", body, pid=152300118)
    f.route(url=f"https://{host}/api/v1/posts/{slug}", js=doc)
    f.save()
    f.truth.update(xid=xid, ss_folder=f"substack-quaysidedispatch-{slug}", ss_img=sha(imgs[1][1]))


def build_c10():
    f = Fixture("c10", vendor=True)
    pub = "ledgerandloom"
    slug = "what-the-auditors-missed"
    imgs = substack_images(f, [("c4b3a291-8f7e-4d6c-9b5a-0e1d2c3b4a59", "jpeg", "Two ledgers", (90, 70, 50), True)])
    preview = ("<p>The audit took eleven weeks and found nothing. That was the first sign something was wrong: "
               "a co-operative with 340 members and cash takings every market day should produce at least a few honest mistakes.</p>"
               + figure(imgs[1][0], "Two ledgers on a desk", "The day book and the members' ledger, 2019.")
               + "<p>When I started reading the day books myself, the totals matched to the penny for 61 straight weeks. "
                 "Real books don't do that. And that is where the second ledger comes in.</p>")
    a = substack_post(f"{pub}.substack.com", slug, "What the Auditors Missed", "Part one of a two-part story", "Ruth Adeyemi",
                      "2026-11-20T09:00:00.000Z", preview, audience="only_paid", pid=151240001)
    a["truncated_body_text"] = "The audit took eleven weeks and found nothing."
    f.route(url=f"https://{pub}.substack.com/api/v1/posts/{slug}", js=a)
    b = substack_post(f"{pub}.substack.com", "the-second-ledger", "The Second Ledger", "Part two", "Ruth Adeyemi",
                      "2026-11-27T09:00:00.000Z", None, audience="only_paid", pid=151234567)
    f.route(url="https://substack.com/api/v1/posts/by-id/151234567", js={"post": b, "publication": {"subdomain": pub}})
    f.save()
    f.truth.update(folder=f"substack-{pub}-{slug}", img=sha(imgs[1][1]))


def build_c11():
    f = Fixture("c11")
    pl = "PLq7Vd2Kc9mXrT4wZ8bN1sYh6Jf3Lp0Ae5"
    lessons = [("Wd2kP8sLq1M", "Lesson 1: Wedging Clay", 312, "0x5a4a3a"), ("Cn4rT6vBx0E", "Lesson 2: Centering", 355, "0x5a4a3b"),
               ("Tr8pLm3QxYs", "Lesson 3: Trimming and Feet", 260, "0x5a4a3c")]
    sents = [(0, 20, "Welcome back. Today we're trimming the bowls we threw last week."),
             (20, 55, "They should be leather hard: firm enough to hold their shape, soft enough to carve."),
             (55, 90, "Here's the thumbnail test. Press the base. If it dents, wait another hour."),
             (90, 140, "Hold the loop tool at about forty-five degrees and take thin ribbons, not chunks."),
             (140, 200, "If the tool starts to chatter and leaves ridges, slow the wheel down and lighten your grip."),
             (200, 260, "Finish the foot ring with a damp sponge. Next lesson, we'll pull handles.")]
    out = {}
    for vid, title, secs, col in lessons:
        out[vid] = f.youtube(vid, {"title": title, "uploader": "Studio Halloran", "channel": "Studio Halloran", "upload_date": "20260901",
                                   "language": "en", "playlist_title": "Ceramics 101: Full Course",
                                   "description": {"Tr8pLm3QxYs": "Trimming a foot ring on a leather-hard bowl: when to start, tool angles, and how to fix a chattered foot.\n\nPart of Ceramics 101: Full Course."}.get(vid, f"{title}. Part of Ceramics 101: Full Course.")},
                             secs, col, transcript("en", sents if vid == "Tr8pLm3QxYs" else [(0, secs, title + ".")]))
    f.yt["playlists"][pl] = {"info": {"title": "Ceramics 101: Full Course", "uploader": "Studio Halloran", "channel": "Studio Halloran",
                                      "description": "Twelve lessons from wedging to glaze firing. New lessons every Tuesday.",
                                      "modified_date": "20261124", "availability": "public"},
                             "entries": [v for v, *_ in lessons]}
    f.save()
    f.truth.update(pl=pl, good_folder=f"yt-{yt_slug('Lesson 3: Trimming and Feet')}-Tr8pLm3QxYs",
                   bad_folder=f"yt-{yt_slug('Ceramics 101: Full Course')}-{pl}", shas={v: sha(p) for v, p in out.items()})


def build_c12():
    f = Fixture("c12")
    a = author("pinecone_press", "Hana Sorensen", 2600)
    d = utc(2026, 11, 18, 17, 0)
    ids = [snowflake(d.replace(minute=i), 7000 + i) for i in range(6)]
    A, B, C, D = (photo_item("GcA1nN0XoAAa111", "jpg"), photo_item("GcB2pP1XoAAb222", "jpg"),
                  photo_item("GcC3qQ2XoAAc333", "jpg"), photo_item("GcD4rR3XoAAd444", "jpg"))
    texts = {
        0: "We're printing a second run of the riso zine. Thread with what changed 👇",
        1: "Paper: switched from 90 gsm to 120 gsm so the green doesn't show through.",
        2: "New cover in fluorescent pink. Pre-orders open Friday at £8.",
        3: "Page count goes from 24 to 28: four pages of reader letters.",
        4: "Proofs came back today. The pink is louder than the screen suggested, in a good way.",
        5: "Shipping from 15 December. UK only for this run, sorry.",
    }
    old = [post(a, ids[0], d, texts[0], media=[A], likes=140, reposts=20, replies=8),
           post(a, ids[1], d.replace(minute=1), texts[1], likes=60, reposts=4, replies=2, reply_to=ids[0]),
           post(a, ids[2], d.replace(minute=2), texts[2], media=[B], likes=75, reposts=9, replies=5, reply_to=ids[1]),
           post(a, ids[3], d.replace(minute=3), texts[3], media=[C], likes=58, reposts=3, replies=1, reply_to=ids[2])]
    new = [post(a, ids[0], d, texts[0], media=[A], likes=231, reposts=34, replies=15),
           post(a, ids[1], d.replace(minute=1), texts[1], likes=97, reposts=6, replies=3, reply_to=ids[0]),
           post(a, ids[3], utc(2026, 11, 18, 17, 3), texts[3], media=[C], likes=90, reposts=5, replies=2, reply_to=ids[1]),
           post(a, ids[4], utc(2026, 12, 5, 11, 40), texts[4], media=[D], likes=120, reposts=11, replies=9, reply_to=ids[3]),
           post(a, ids[5], utc(2026, 12, 5, 11, 41), texts[5], likes=88, reposts=7, replies=6, reply_to=ids[4])]
    pa = f.x_photo(A, "Zine, first run", (200, 60, 120))
    pb = f.x_photo(B, "Pink cover, pre-orders", (240, 90, 160))
    pc = f.x_photo(C, "28 pages", (60, 140, 90))
    pd = f.x_photo(D, "Proofs", (250, 120, 180))
    # The pre-existing archive is what catalog.py wrote two weeks ago, made by running it against the old thread.
    old_routes = list(f.routes)
    f.x_thread(thread_doc(old))
    f.save()
    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp) / "work"
        shutil.copytree(f.root, work, symlinks=True)
        (work / "archive").mkdir()
        env = dict(os.environ, PATH=f"{work / 'bin'}:{os.environ['PATH']}", TZ="UTC")
        subprocess.run(["uv", "run", "--script", str(CATALOG), f"https://x.com/pinecone_press/status/{ids[0]}", "-o", "archive"],
                       cwd=work, env=env, check=True, capture_output=True)
        src = work / "archive" / f"x-pinecone_press-{ids[0]}"
        shutil.copytree(src, f.root / "archive" / src.name)
    folder = f.root / "archive" / f"x-pinecone_press-{ids[0]}"
    (folder / "notes.md").write_text(
        "# Riso zine reprint: my notes\n\n- Ask Hana whether the 120 gsm stock is recycled.\n"
        "- Compare against the first-run copy on my shelf (24 pp).\n- Pre-order placed 2026-11-21, order #RZ-0412.\n")
    f.routes = old_routes
    f.x_thread(thread_doc(new), extra_ids=[ids[2]])  # the deleted post's id now 404s below
    f.routes = [r for r in f.routes if r.get("url") != f"https://api.fxtwitter.com/2/thread/{ids[2]}"]
    f.route(url=f"https://api.fxtwitter.com/2/thread/{ids[2]}", status=404, js={"code": 404, "message": "NOT_FOUND"})
    f.save()
    f.truth.update(folder=f"archive/x-pinecone_press-{ids[0]}", ids=ids, A=sha(pa), B=sha(pb), C=sha(pc), D=sha(pd),
                   notes=sha(folder / "notes.md"), texts=texts)


BUILDERS = {f"c{n:02}": globals()[f"build_c{n:02}"] for n in range(1, 13)}

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--vendor", type=Path)
    ap.add_argument("--truth", type=Path)
    ap.add_argument("cases", nargs="*")
    a = ap.parse_args()
    VENDOR = a.vendor or next((p for p in CASES.glob("c*/fixtures/sandbox/vendor")), None)
    if VENDOR is None:
        sys.exit("need --vendor DIR (uv pip install --target DIR beautifulsoup4 markdownify)")
    if a.vendor is None:  # copy out first: rebuilding that case deletes it
        tmpv = Path(tempfile.mkdtemp()) / "vendor"
        shutil.copytree(VENDOR, tmpv)
        VENDOR = tmpv
    for cid in a.cases or BUILDERS:
        BUILDERS[cid]()
        print("built", cid)
    if a.truth:
        a.truth.write_text(json.dumps(TRUTH, indent=1, ensure_ascii=False) + "\n")
