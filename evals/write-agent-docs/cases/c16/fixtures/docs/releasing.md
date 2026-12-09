# Releasing

1. Make sure `main` is green in CI.
2. Bump `info.version` in `server/openapi.yaml`.
3. Add a section to `CHANGELOG.md`.
4. Tag `vX.Y.Z` and push the tag. The release workflow builds binaries for linux/amd64, linux/arm64 and darwin/arm64 and attaches them to the GitHub release.
5. Announce in #pinpoint-releases.
