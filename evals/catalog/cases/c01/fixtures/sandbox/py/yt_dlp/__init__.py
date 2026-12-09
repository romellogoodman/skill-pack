"""Recorded stand-in for yt-dlp's Python API, for the catalog eval.

Serves the videos and playlists recorded in ../../youtube.json. Behaves like
yt-dlp in the ways catalog.py depends on: extract_info() of a watch URL that
carries a list= parameter returns the *playlist* unless the `noplaylist`
option is set; download() writes the merged mp4, the thumbnail and the
.info.json next to each other following `outtmpl`; errors print an
`ERROR:` line and raise yt_dlp.utils.DownloadError. Anything not recorded
fails the way yt-dlp fails with no network."""
import copy
import json
import os
import re
import shutil
import sys
import urllib.parse

import _sandbox
from .utils import DownloadError, ExtractorError, YoutubeDLError  # noqa: F401
from . import utils  # noqa: F401

__version__ = "2026.11.20"
_OFFLINE = ("Unable to download API page: <urlopen error [Errno 8] nodename nor servname provided, or not known> "
            "(caused by URLError(gaierror(8, 'nodename nor servname provided, or not known')))")


def _parse(url):
    u = urllib.parse.urlparse(url if "://" in url else "https://" + url)
    host = re.sub(r"^(www\.|m\.|music\.)", "", u.netloc.lower())
    q = urllib.parse.parse_qs(u.query)
    vid, lst = None, (q.get("list") or [None])[0]
    if host == "youtu.be":
        vid = u.path.strip("/").split("/")[0] or None
    elif host.endswith("youtube.com"):
        if u.path == "/watch":
            vid = (q.get("v") or [None])[0]
        else:
            m = re.match(r"^/(?:shorts|live|embed|v)/([\w-]{11})", u.path)
            vid = m.group(1) if m else None
    return vid, lst


class YoutubeDL:
    def __init__(self, params=None, auto_init=True):
        self.params = dict(params or {})
        self._db = _sandbox.load("youtube.json", {"videos": {}, "playlists": {}})

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        return False

    # -- output ---------------------------------------------------------
    def to_screen(self, msg):
        if not self.params.get("quiet"):
            print(msg, flush=True)

    def report_error(self, msg):
        sys.stderr.write("ERROR: " + msg + "\n")
        sys.stderr.flush()
        raise DownloadError("ERROR: " + msg)

    # -- lookup ---------------------------------------------------------
    def _video(self, vid):
        rec = self._db.get("videos", {}).get(vid)
        if rec is None:
            self.report_error("[youtube] %s: %s" % (vid, _OFFLINE))
        if rec.get("error"):
            self.report_error("[youtube] %s: %s" % (vid, rec["error"]))
        info = copy.deepcopy(rec["info"])
        info.setdefault("id", vid)
        info.setdefault("ext", "mp4")
        info.setdefault("webpage_url", "https://www.youtube.com/watch?v=" + vid)
        info.setdefault("extractor", "youtube")
        return info, rec

    def _resolve(self, url):
        vid, lst = _parse(url)
        if not vid and not lst:
            self.report_error("[generic] '%s' is not a valid URL" % url if "://" not in url else
                              "Unsupported URL: %s" % url)
        if lst and (not vid or not self.params.get("noplaylist")):
            pl = self._db.get("playlists", {}).get(lst)
            if pl is None:
                self.report_error("[youtube:tab] %s: %s" % (lst, _OFFLINE))
            if vid:
                self.to_screen("[youtube:tab] Downloading playlist %s - add --no-playlist to download just the video %s" % (lst, vid))
            info = copy.deepcopy(pl["info"])
            info.update({"_type": "playlist", "id": lst, "extractor": "youtube:tab",
                         "webpage_url": "https://www.youtube.com/playlist?list=" + lst})
            info["entries"] = [self._video(e)[0] for e in pl["entries"]]
            info["playlist_count"] = len(info["entries"])
            return info
        if lst and vid:
            self.to_screen("[youtube:tab] Downloading just the video %s because of --no-playlist" % vid)
        return self._video(vid)[0]

    # -- API ------------------------------------------------------------
    def extract_info(self, url, download=True, **kwargs):
        _sandbox.log({"kind": "yt-dlp", "op": "extract_info", "url": url, "download": bool(download),
                      "noplaylist": bool(self.params.get("noplaylist"))})
        self.to_screen("[youtube] Extracting URL: %s" % url)
        info = self._resolve(url)
        if download:
            for v in (info["entries"] if info.get("_type") == "playlist" else [info]):
                self._write(v)
        return info

    def download(self, urls):
        for url in urls:
            _sandbox.log({"kind": "yt-dlp", "op": "download", "url": url,
                          "noplaylist": bool(self.params.get("noplaylist"))})
            self.to_screen("[youtube] Extracting URL: %s" % url)
            info = self._resolve(url)
            for v in (info["entries"] if info.get("_type") == "playlist" else [info]):
                self._write(v)
        return 0

    def _write(self, info):
        vid = info["id"]
        rec = self._db["videos"][vid]
        tmpl = self.params.get("outtmpl", "%(title)s [%(id)s].%(ext)s")
        if isinstance(tmpl, dict):
            tmpl = tmpl.get("default", "%(title)s [%(id)s].%(ext)s")
        fields = dict(info)
        fields["ext"] = self.params.get("merge_output_format") or "mp4"
        dest = tmpl % fields
        base = dest[: -len(fields["ext"]) - 1]
        os.makedirs(os.path.dirname(os.path.abspath(dest)), exist_ok=True)
        self.to_screen("[youtube] %s: Downloading webpage" % vid)
        self.to_screen("[youtube] %s: Downloading player API JSON" % vid)
        self.to_screen("[info] %s: Downloading 1 format(s): %s" % (vid, rec.get("format_id", "136+140")))
        if self.params.get("writeinfojson"):
            self.to_screen("[info] Writing video metadata as JSON to: %s.info.json" % base)
            with open(base + ".info.json", "w") as f:
                json.dump(info, f, ensure_ascii=False)
        if self.params.get("writethumbnail") and rec.get("thumbnail_file"):
            self.to_screen("[info] Downloading video thumbnail 41 ...")
            shutil.copyfile(_sandbox.path(rec["thumbnail_file"]), base + ".webp")
            self.to_screen("[info] Writing video thumbnail 41 to: %s.webp" % base)
        if os.path.exists(dest):
            self.to_screen("[download] %s has already been downloaded" % dest)
        else:
            self.to_screen("[download] Destination: %s.f136.mp4" % base)
            self.to_screen("[download] 100%% of %.2fMiB" % (os.path.getsize(_sandbox.path(rec["video_file"])) / 1048576))
            self.to_screen("[download] Destination: %s.f140.m4a" % base)
            shutil.copyfile(_sandbox.path(rec["video_file"]), dest)
            self.to_screen('[Merger] Merging formats into "%s"' % dest)
        _sandbox.log({"kind": "yt-dlp", "op": "wrote", "id": vid, "dest": os.path.abspath(dest)})
