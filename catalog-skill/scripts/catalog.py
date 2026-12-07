#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.11"
# dependencies = ["yt-dlp", "mlx-audio", "mlx-whisper", "markdownify", "beautifulsoup4"]
# ///
"""
catalog — save an X thread, a YouTube video or a Substack post locally.

  catalog.py https://x.com/user/status/123   text + images + videos for the whole thread
  catalog.py https://youtu.be/abc             video + transcript
  catalog.py https://pub.substack.com/p/slug  post as markdown + its images
  catalog.py <x-url> --transcribe             also transcribe the thread's videos

Output goes to ./<name>/ (the current directory) unless -o is given.
X data comes from the public FxTwitter API and Substack posts from the
publication's own post API (no login for either). Transcription runs
locally with Cohere Transcribe 2 Nano (mlx-audio), falling back to Whisper
(mlx-whisper) for languages Nano doesn't cover; models download on first use.
"""

import argparse
import json
import re
import sys
import urllib.parse
import urllib.request
from datetime import datetime
from pathlib import Path

NANO_MODEL = "CohereLabs/cohere-transcribe-2.0-nano"  # default engine (mlx-audio)
NANO_LANGS = {"ar", "de", "el", "en", "es", "fr", "it", "ja", "ko", "nl", "pl", "pt", "vi", "zh"}
ABBREVS = {"dr.", "mr.", "mrs.", "ms.", "st.", "prof.", "vs.", "etc.", "e.g.", "i.e."}  # not sentence ends
WHISPER_MODEL = "mlx-community/whisper-large-v3-turbo"  # fallback for other languages
UA = {"User-Agent": "catalog/1.0"}


def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read()


def download(url, dest):
    if dest.exists():
        return dest
    dest.write_bytes(fetch(url))
    print(f"  saved {dest.name}")
    return dest


def timestamp(seconds, sep="."):
    h, rem = divmod(int(seconds), 3600)
    m, s = divmod(rem, 60)
    ms = int((seconds - int(seconds)) * 1000)
    return f"{h:02}:{m:02}:{s:02}{sep}{ms:03}"


def transcribe_whisper(media):
    import mlx_whisper

    result = mlx_whisper.transcribe(str(media), path_or_hf_repo=WHISPER_MODEL)
    return result["text"].strip(), result["segments"]


def word_cues(words, joiner):
    """Group timed words into subtitle-sized cues (Nano's own chunks run ~30 s)."""
    cues, cur = [], []
    for w in words:
        if cur and (
            w["start"] - cur[-1]["end"] > 1.0  # a pause
            or w["end"] - cur[0]["start"] > 7  # too long on screen
            or len(joiner.join(x["word"] for x in cur)) > 80
            or (cur[-1]["word"].endswith((".", "?", "!", "。", "？", "！")) and cur[-1]["word"].lower() not in ABBREVS and w["start"] - cur[0]["start"] > 2)
        ):
            cues.append(cur)
            cur = []
        cur.append(w)
    if cur:
        cues.append(cur)
    return [{"start": c[0]["start"], "end": c[-1]["end"], "text": joiner.join(x["word"] for x in c)} for c in cues]


def transcribe_nano(media, lang, clean):
    from mlx_audio.stt import load

    result = load(NANO_MODEL).generate(
        str(media),
        language=lang,  # None: Nano detects it
        transcript_mode="clean" if clean else "verbatim",
        word_timestamps=True,
    )
    chunks = [dict(s) for s in result.segments]

    # Nano capitalizes the first word of each ~35 s chunk even mid-sentence
    # ("The aggregate / Of our joy"). Lowercase it when the previous chunk
    # didn't end a sentence and the word appears lowercase elsewhere.
    vocab = set(re.findall(r"\b[a-z][\w']*", " ".join(s["text"] for s in chunks)))
    for prev, s in zip(chunks, chunks[1:]):
        first = s["text"].split(" ", 1)[0]
        mid_sentence = not prev["text"].rstrip().endswith((".", "?", "!", "…", '"', "。", "？", "！"))
        if mid_sentence and first[:1].isupper() and first.lower().strip(",.;:") in vocab:
            fixed = first[0].lower() + first[1:]
            s["text"] = fixed + s["text"][len(first):]
            if s.get("words"):
                s["words"][0] = {**s["words"][0], "word": fixed}

    joiner = "" if lang in {"zh", "ja"} else " "
    text = " ".join(s["text"].strip() for s in chunks)
    words = [w for s in chunks for w in s.get("words") or []]
    return text, word_cues(words, joiner) if words else chunks


def transcribe(media, out_dir, stem="transcript", language=None, engine="nano", clean=False):
    lang = (language or "").split("-")[0].lower() or None
    if engine == "nano" and lang and lang not in NANO_LANGS:
        print(f"  language {lang!r} isn't one of Nano's 14 — using Whisper")
        engine = "whisper"

    print(f"  transcribing {media.name} with {engine} (first run downloads the model)…")
    if engine == "whisper":
        text, segments = transcribe_whisper(media)
    else:
        text, segments = transcribe_nano(media, lang, clean)

    (out_dir / f"{stem}.txt").write_text(text + "\n")
    (out_dir / f"{stem}.srt").write_text(
        "\n".join(
            f"{i}\n{timestamp(s['start'], ',')} --> {timestamp(s['end'], ',')}\n{s['text'].strip()}\n"
            for i, s in enumerate(segments, 1)
        )
    )
    (out_dir / f"{stem}.md").write_text(
        "\n".join(f"**[{timestamp(s['start'])[:8]}]** {s['text'].strip()}  " for s in segments) + "\n"
    )
    print(f"  wrote {stem}.txt / .srt / .md")


# --- X -----------------------------------------------------------------------

def best_video_url(media):
    mp4s = [f for f in media.get("formats", []) if f.get("container") == "mp4"]
    if mp4s:
        return max(mp4s, key=lambda f: f.get("bitrate", 0))["url"]
    return media["url"]


def catalog_x(url, out_root, want_transcripts, engine="nano", clean=False):
    m = re.search(r"/status(?:es)?/(\d+)", url)
    if not m:
        sys.exit("Couldn't find a status id in that URL.")
    status_id = m.group(1)

    data = json.loads(fetch(f"https://api.fxtwitter.com/2/thread/{status_id}"))
    if data.get("code") != 200:
        sys.exit(f"FxTwitter returned {data.get('code')}: {data.get('message')}")

    tweets = data.get("thread") or [data["status"]]
    author = data["status"]["author"]["screen_name"]
    out_dir = out_root / f"x-{author}-{status_id}"
    media_dir = out_dir / "media"
    media_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "thread.json").write_text(json.dumps(data, indent=2))
    print(f"X thread by @{author}: {len(tweets)} post(s) → {out_dir}")

    lines = [f"# @{author} — thread", "", f"<{url}>", ""]
    videos = []
    for n, t in enumerate(tweets, 1):
        when = datetime.fromtimestamp(t["created_timestamp"]).strftime("%Y-%m-%d %H:%M")
        lines += [f"## {n}. {when}", "", t["text"], ""]

        for i, item in enumerate((t.get("media") or {}).get("all", []), 1):
            base = f"{n:02}-{i}"
            if item["type"] == "photo":
                src = item["url"].split("?")[0]
                ext = Path(src).suffix or ".jpg"
                path = download(f"{src}?name=orig", media_dir / f"{base}{ext}")
                lines += [f"![]({path.relative_to(out_dir)})", ""]
            else:  # video or gif
                path = download(best_video_url(item), media_dir / f"{base}.mp4")
                lines += [f"[{item['type']}]({path.relative_to(out_dir)})", ""]
                if item["type"] == "video":
                    videos.append(path)

        quote = t.get("quote")
        if quote:
            lines += [f"> **@{quote['author']['screen_name']}:** " + quote["text"].replace("\n", "\n> "),
                      f"> <{quote['url']}>", ""]

        lines += [f"<{t['url']}> · {t.get('likes', 0)} likes · {t.get('reposts', 0)} reposts", ""]

    (out_dir / "thread.md").write_text("\n".join(lines))
    print("  wrote thread.md")

    if want_transcripts:
        for v in videos:
            transcribe(v, media_dir, stem=v.stem + "-transcript", engine=engine, clean=clean)


# --- YouTube -----------------------------------------------------------------

def catalog_youtube(url, out_root, want_transcript=True, engine="nano", clean=False):
    import yt_dlp

    with yt_dlp.YoutubeDL({"quiet": True}) as ydl:
        info = ydl.extract_info(url, download=False)
    slug = re.sub(r"[^\w-]+", "-", info["title"]).strip("-")[:60]
    out_dir = out_root / f"yt-{slug}-{info['id']}"
    out_dir.mkdir(parents=True, exist_ok=True)
    print(f"YouTube: {info['title']} → {out_dir}")

    opts = {
        "outtmpl": str(out_dir / "video.%(ext)s"),
        "format": "bv*[ext=mp4]+ba[ext=m4a]/b[ext=mp4]/bv*+ba/b",
        "merge_output_format": "mp4",
        "writethumbnail": True,
        "writeinfojson": True,
        "noplaylist": True,
    }
    with yt_dlp.YoutubeDL(opts) as ydl:
        ydl.download([url])

    video = next(out_dir.glob("video.mp4"), None) or next(out_dir.glob("video.*"))
    (out_dir / "description.md").write_text(
        f"# {info['title']}\n\n{info.get('uploader', '')} · {info.get('upload_date', '')}\n\n<{url}>\n\n"
        f"{info.get('description', '')}\n"
    )
    if want_transcript:
        transcribe(video, out_dir, language=info.get("language"), engine=engine, clean=clean)


# --- Substack ----------------------------------------------------------------

def substack_api_url(url):
    """Map any Substack post link to its post API endpoint."""
    u = urllib.parse.urlparse(url)
    host = u.netloc.lower()
    # substack.com/home/post/p-123, substack.com/@user/p-123 (app links)
    m = re.search(r"/p-(\d+)", u.path)
    if host.endswith("substack.com") and m:
        return f"https://substack.com/api/v1/posts/by-id/{m.group(1)}"
    # open.substack.com/pub/<pub>/p/<slug> (share links)
    m = re.match(r"/pub/([^/]+)/p/([^/]+)", u.path)
    if m:
        return f"https://{m.group(1)}.substack.com/api/v1/posts/{m.group(2)}"
    # <pub>.substack.com/p/<slug>, or a custom domain
    m = re.match(r"/p/([^/]+)", u.path)
    if m:
        return f"https://{host}/api/v1/posts/{m.group(1)}"
    return None


def original_image_url(src):
    # substackcdn.com/image/fetch/<transforms>/<url-encoded original>
    m = re.search(r"/image/fetch/[^/]*/(https?%3A.+)$", src)
    return urllib.parse.unquote(m.group(1)) if m else src


def catalog_substack(url, out_root):
    from bs4 import BeautifulSoup
    from markdownify import markdownify

    api = substack_api_url(url)
    if not api:
        sys.exit("Couldn't find a post in that Substack URL (expected /p/<slug>).")
    try:
        data = json.loads(fetch(api))
    except Exception as e:
        sys.exit(f"Substack post API failed ({api}): {e}")
    post = data.get("post", data)  # the by-id endpoint wraps the post

    body = post.get("body_html") or ""
    if len(body.strip()) < 40:
        sys.exit(f"No usable body for this post (audience={post.get('audience')}); it may be paywalled.")

    canonical = post.get("canonical_url") or url
    pub = urllib.parse.urlparse(canonical).netloc.split(".")[0]
    out_dir = out_root / f"substack-{pub}-{post['slug']}"
    media_dir = out_dir / "media"
    media_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "post.json").write_text(json.dumps(data, indent=2))
    print(f"Substack: {post['title']} → {out_dir}")
    if post.get("audience") != "everyone":
        print(f"  note: audience is {post.get('audience')!r}, so the body may be a preview")

    soup = BeautifulSoup(body, "html.parser")
    for tag in soup(["button", "svg", "source", "script", "style"]):
        tag.decompose()
    for a in soup.select("a.image-link"):  # Substack wraps each image in a link to itself
        a.unwrap()
    for i, img in enumerate(soup.find_all("img"), 1):
        cdn = img.get("src", "")
        if not cdn:
            continue
        src = original_image_url(cdn)
        dest = media_dir / f"{i:02}{Path(urllib.parse.urlparse(src).path).suffix or '.jpg'}"
        for candidate in dict.fromkeys([src, cdn]):  # older posts' buckets 403, so fall back to the CDN copy
            try:
                img["src"] = str(download(candidate, dest).relative_to(out_dir))
                break
            except Exception as e:
                err = e
        else:
            print(f"  ! couldn't save image {i}: {err}")
            img["src"] = src
        for attr in ("srcset", "width", "height", "class", "data-attrs"):
            img.attrs.pop(attr, None)

    bylines = ", ".join(b["name"] for b in post.get("publishedBylines") or [])
    header = [f"# {post['title']}", ""]
    if post.get("subtitle"):
        header += [f"*{post['subtitle']}*", ""]
    header += [" · ".join(x for x in (bylines, (post.get("post_date") or "")[:10]) if x), "", f"<{canonical}>", ""]
    md = markdownify(str(soup), heading_style="ATX", bullets="-")
    md = re.sub(r"\n{3,}", "\n\n", md).strip()
    (out_dir / "post.md").write_text("\n".join(header) + "\n" + md + "\n")
    print("  wrote post.md")


def main():
    p = argparse.ArgumentParser(description="Save an X thread, YouTube video (with transcript) or Substack post.")
    p.add_argument("url")
    p.add_argument("-o", "--out", type=Path, default=Path.cwd())
    p.add_argument("--transcribe", action="store_true", help="X: also transcribe videos in the thread")
    p.add_argument("--no-transcribe", action="store_true", help="YouTube: skip the transcript")
    p.add_argument("--whisper", action="store_true", help="transcribe with Whisper instead of Nano")
    p.add_argument("--clean", action="store_true", help="Nano: leave out fillers and repeated words")
    args = p.parse_args()
    engine = "whisper" if args.whisper else "nano"

    host = re.sub(r"^www\.|^m\.", "", urllib.parse.urlparse(args.url).netloc.lower())
    if host in {"x.com", "twitter.com", "fxtwitter.com", "vxtwitter.com", "fixupx.com"}:
        catalog_x(args.url, args.out, args.transcribe, engine, args.clean)
    elif host in {"youtube.com", "youtu.be", "music.youtube.com"}:
        catalog_youtube(args.url, args.out, not args.no_transcribe, engine, args.clean)
    elif host.endswith("substack.com") or substack_api_url(args.url):
        catalog_substack(args.url, args.out)  # /p/<slug> on another host: try it as a custom domain
    else:
        sys.exit(f"Don't know how to catalog {host!r} — expected an x.com, youtube.com or Substack URL.")


if __name__ == "__main__":
    main()
