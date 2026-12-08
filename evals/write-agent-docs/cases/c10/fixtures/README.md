# tilecache

A caching proxy that sits between our web maps and the upstream tile
providers. Upstream providers rate-limit and bill per request; tilecache
serves repeat requests from disk or S3 so a busy map costs the same as a quiet
one.

    uv sync
    just serve

Tiles are addressed as `/{layer}/{z}/{x}/{y}.png`.

## 2.0

2.0 moved the package under `src/`, replaced the single cache module with a
`storage` package (disk and S3 backends), and dropped the Redis backend, which
nobody ran in production. Tooling is now uv, ruff and pyright.
