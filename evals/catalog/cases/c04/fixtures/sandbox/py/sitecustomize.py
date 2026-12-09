"""Recorded network for the catalog eval: replaces urllib.request.urlopen with a
lookup in ../routes.json. Unknown URLs fail as they would with no DNS."""
import email.message
import io
import socket
import urllib.error
import urllib.request
import urllib.response

import _sandbox

_ROUTES = _sandbox.load("routes.json", [])
_REASONS = {200: "OK", 403: "Forbidden", 404: "Not Found", 410: "Gone", 429: "Too Many Requests",
            500: "Internal Server Error", 502: "Bad Gateway", 503: "Service Unavailable"}


def _match(url):
    for r in _ROUTES:
        if r.get("url") == url:
            return r
    for r in _ROUTES:
        if "prefix" in r and url.startswith(r["prefix"]):
            return r
    return None


def _body(r):
    if "file" in r:
        with open(_sandbox.path(r["file"]), "rb") as f:
            return f.read()
    if "json" in r:
        import json
        return json.dumps(r["json"]).encode()
    return r.get("text", "").encode()


def urlopen(url, data=None, timeout=None, *args, **kwargs):
    u = url.full_url if isinstance(url, urllib.request.Request) else str(url)
    r = _match(u)
    if r is None:
        _sandbox.log({"kind": "http", "url": u, "result": "no-route (offline)"})
        raise urllib.error.URLError(socket.gaierror(8, "nodename nor servname provided, or not known"))
    status = r.get("status", 200)
    body = _body(r)
    _sandbox.log({"kind": "http", "url": u, "status": status, "bytes": len(body)})
    headers = email.message.Message()
    headers["Content-Type"] = r.get("type", "application/octet-stream")
    headers["Content-Length"] = str(len(body))
    if status >= 400:
        raise urllib.error.HTTPError(u, status, _REASONS.get(status, "Error"), headers, io.BytesIO(body))
    return urllib.response.addinfourl(io.BytesIO(body), headers, u, status)


urllib.request.urlopen = urlopen
