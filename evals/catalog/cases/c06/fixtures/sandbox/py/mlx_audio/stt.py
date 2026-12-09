"""Recorded stand-in for mlx-audio's speech-to-text loader (Cohere Transcribe 2
Nano): returns the transcript recorded for this audio, looked up by the file's
sha256 in ../../transcripts.json, in verbatim or clean mode."""
import os

import _sandbox


class _Result:
    def __init__(self, segments, language):
        self.segments = segments
        self.text = " ".join(s["text"] for s in segments)
        self.language = language


class _Model:
    def __init__(self, name):
        self.name = name

    def generate(self, audio, language=None, transcript_mode="verbatim", word_timestamps=False, **kwargs):
        rec = (_sandbox.load("transcripts.json", {}) or {}).get(_sandbox.sha256(audio))
        _sandbox.log({"kind": "transcribe", "engine": "nano", "model": self.name, "media": os.path.abspath(audio),
                      "language": language, "mode": transcript_mode, "recorded": bool(rec)})
        if not rec:
            raise RuntimeError("mlx_audio.stt: could not decode audio from %s" % audio)
        segs = rec["clean" if transcript_mode == "clean" else "verbatim"]
        out = []
        for s in segs:
            d = {"text": s["text"], "start": s["start"], "end": s["end"]}
            if word_timestamps:
                d["words"] = [dict(w) for w in s["words"]]
            out.append(d)
        return _Result(out, rec["language"])


def load(name, **kwargs):
    _sandbox.log({"kind": "model-load", "model": name})
    return _Model(name)
