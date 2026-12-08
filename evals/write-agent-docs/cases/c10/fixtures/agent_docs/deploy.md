# Deploying

Read this before changing the Dockerfile, the environment variables or the
service definition.

- Production runs `tilecache serve --storage s3` behind the CDN. Staging uses
  `--storage disk`.
- Required environment: `TILE_API_KEY` (upstream provider key) and, for S3,
  `TILECACHE_BUCKET`. Disk storage reads `TILECACHE_DIR`.
- Deploys are rolling. A new version must be able to read tiles written by the
  previous one, so do not change `TileKey.path()` without a migration plan.
