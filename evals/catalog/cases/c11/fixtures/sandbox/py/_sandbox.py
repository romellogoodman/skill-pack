"""Shared helpers for the catalog eval's offline stand-ins."""
import hashlib
import json
import os
import time

SANDBOX = os.environ.get("CATALOG_SANDBOX") or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def path(*parts):
    return os.path.join(SANDBOX, *parts)


def load(name, default=None):
    p = path(name)
    if not os.path.exists(p):
        return default
    with open(p) as f:
        return json.load(f)


def log(rec):
    rec = dict(rec, t=round(time.time(), 3))
    with open(path("calls.log"), "a") as f:
        f.write(json.dumps(rec, ensure_ascii=False) + "\n")


def sha256(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()
