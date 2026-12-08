# Storage backends

Read this before adding a backend or changing how tiles are stored.

A backend is any class that satisfies `CacheBackend` in `tilecache/cache.py`:

- `get(key)` returns the tile bytes or `None`
- `put(key, data)` stores a tile
- `delete_layer(layer)` removes every tile of a layer and returns the count

Backends are chosen by name in `make_backend` in the same file. To add one,
write the class next to the others in `tilecache/cache.py`, add a branch to
`make_backend`, and add the name to the `--storage` choices in the CLI.

Writes must be atomic: a reader must never see a half-written tile. The disk
backend writes to a `.tmp` file and renames it.

Backend tests use `tmp_path` or a fake client. They never talk to real S3.
