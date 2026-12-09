"""Recorded stand-in for mlx-whisper: returns the transcript recorded for this
audio (looked up by the file's sha256 in ../transcripts.json)."""
import os

import _sandbox


def transcribe(audio, path_or_hf_repo=None, **kwargs):
    rec = (_sandbox.load("transcripts.json", {}) or {}).get(_sandbox.sha256(audio))
    _sandbox.log({"kind": "transcribe", "engine": "whisper", "model": path_or_hf_repo,
                  "media": os.path.abspath(audio), "recorded": bool(rec)})
    if not rec:
        raise RuntimeError("mlx_whisper: failed to decode audio from %s" % audio)
    segs = [{"id": i, "start": s["start"], "end": s["end"], "text": " " + s["text"]} for i, s in enumerate(rec["whisper"])]
    return {"text": " " + " ".join(s["text"] for s in rec["whisper"]), "segments": segs, "language": rec["language"]}
