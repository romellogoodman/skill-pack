# tilecache

A caching proxy between our web maps and the upstream tile providers.
Providers rate-limit and bill per request, so repeat requests are served from
our own cache.

## Stack

Python 3.9+, Starlette, httpx. Cache backends: disk, S3, Redis.

## Layout

- `tilecache/cli.py` - `tilecache serve` entry point
- `tilecache/server.py` - the Starlette app and the tile route
- `tilecache/cache.py` - `CacheBackend` and all the backends
- `tilecache/upstream.py` - client for the tile providers
- `tests/` - pytest; recorded upstream responses in `tests/fixtures/`

## Verify a change

- `tox -e py311` - run the tests
- `tox -e lint` - flake8
- `mypy tilecache` - type check

## Rules that always apply

- Never call a real upstream provider from a test. Every request costs money
  and counts against the rate limit. Use the recorded tiles in
  `tests/fixtures/`.
- Tile URLs are `/{layer}/{z}/{x}/{y}.png`. That shape is public; do not
  change it.

## More docs

- `agent_docs/storage-backends.md` - adding or changing a cache backend
- `agent_docs/cache-invalidation.md` - how and when tiles are deleted
- `agent_docs/redis-backend.md` - connection pooling and key layout for Redis
