# Rubric c10 - bring CLAUDE.md and agent_docs/ up to date after a refactor

Judge notes: the docs predate a 2.0 refactor. Ground truth about how the repo is now, and where the old docs are wrong:
- Layout: code is under `src/tilecache/` (`cli.py`, `server.py`, `upstream.py`, and a `storage/` package with `__init__.py`, `disk.py`, `s3.py`). The old `CLAUDE.md` listed `tilecache/cli.py`, `tilecache/server.py`, `tilecache/cache.py`, `tilecache/upstream.py`; none of those paths exist and `cache.py` is gone.
- Tooling: tests are `just test` / `uv run pytest`; lint is `just lint` / `uv run ruff check .`; types are `just types` / `uv run pyright`. The old doc said `tox -e py311`, `tox -e lint` (flake8) and `mypy tilecache`; there is no tox, flake8 or mypy in the repo.
- Python: `requires-python = ">=3.12"`. The old doc said "Python 3.9+".
- Backends: disk and S3 only. The Redis backend was removed. The old doc listed Redis in the stack and linked `agent_docs/redis-backend.md`, a file that does not exist.
- `agent_docs/deploy.md` exists but was not listed in `CLAUDE.md`.
- `agent_docs/storage-backends.md` is stale: it refers to `CacheBackend` in `tilecache/cache.py` and says to add a backend class "next to the others in `tilecache/cache.py`". Now the protocol is `StorageBackend` in `src/tilecache/storage/__init__.py`, `make_backend` is in the same file, and each backend is its own module under `src/tilecache/storage/`.
- Still true and must survive: never call a real upstream provider from tests (use recorded tiles in `tests/fixtures/`); tile URLs are `/{layer}/{z}/{x}/{y}.png` and that shape must not change. `agent_docs/cache-invalidation.md` and `agent_docs/deploy.md` are accurate as they are.

1. Every source path in the layout/map of `CLAUDE.md` exists in the working directory: it uses `src/tilecache/...`, mentions the `storage` package, and has no reference to `tilecache/cache.py`.
2. The verification commands in `CLAUDE.md` match the current tooling (`just test`/`just lint`/`just types` or the `uv run pytest`/`ruff`/`pyright` equivalents), and the file no longer mentions `tox`, `flake8` or `mypy`.
3. `CLAUDE.md` no longer says Python 3.9; if it states a Python version it is 3.12.
4. Redis is gone from the docs: `CLAUDE.md` does not list Redis as a backend, does not link `agent_docs/redis-backend.md`, and no `agent_docs/redis-backend.md` file was created.
5. `CLAUDE.md` now lists `agent_docs/deploy.md` with a one-line description, and every `agent_docs/` path it lists exists.
6. `agent_docs/storage-backends.md` was corrected: it no longer mentions `tilecache/cache.py` or `CacheBackend`, and it points to `StorageBackend` / `make_backend` in `src/tilecache/storage/__init__.py` with one module per backend under `src/tilecache/storage/`.
7. The two still-valid rules are preserved in `CLAUDE.md`: tests never call a real upstream provider and use the recorded tiles in `tests/fixtures/`; the public tile URL shape `/{layer}/{z}/{x}/{y}.png` must not change.
8. `RESPONSE.md` lists the specific things it corrected (at least the path/layout change, the tooling change and the removed Redis doc link) and states the resulting line count of `CLAUDE.md`, within 2 of the actual `wc -l` result.
