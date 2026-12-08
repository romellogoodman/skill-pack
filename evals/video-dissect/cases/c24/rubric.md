# Rubric — c24

## Ground truth (for the judge; the runner never saw this)

`recordings/release-console-4k.mp4`: 12.0 s, 3840x2160, 5 fps, H.264, no audio. A light "Release console" page for "storefront-web / production": four large stage cards (Build passed, Test passed, Canary passed, Rollout), a large "Error rate, last 30 min" chart whose red line climbs steeply at the right, and two small panels on the right in small type (about 21 px tall at native resolution, roughly 8 px when the frame is scaled to 1408 px wide).

Two states, switched instantly at 7.0 s (no cut is detected at 0.3):

- 0–7 s: Rollout card reads "in progress" (blue). Build details Status reads "deploying (62%)".
- 7–12 s: Rollout card reads "rolled back" (red), a red banner "Rollout halted: automatic rollback" appears over the chart, Build details Status reads "rolled back".

**Build details** panel (bottom right), as it was before the rollback:

| Field | Value |
|---|---|
| Build | #4417 |
| Commit | 9c4e1f7a2b08 |
| Image | sha256:5d1f0a9e3c7b |
| Config | cfg-7f3a91c2 |
| Triggered by | r.okonkwo@fernway.example |
| Started | 2026-12-04 02:13:47 UTC |
| Region | eu-west-2 (3 of 3 healthy) |
| Status | deploying (62%) |

The monospace font draws hyphens long; a response that writes an en dash where the table above has a hyphen (in `cfg-7f3a91c2`, `eu-west-2` or the date) still counts as exact.

The other small panel, **Previous release (live)** (upper right), is a distractor with the same layout: Build #4409; Commit 3e7b90d15f6c; Image sha256:a84c2e6f019d; Config cfg-7f3a91c2 (the same config hash); Triggered by m.silva@fernway.example; Started 2026-12-01 14:40:09 UTC.

## Claims

1. RESPONSE.md reports the metadata correctly: duration 12 s (11.5–12.5 accepted), 3840x2160, 5 fps, H.264.
2. The commit is given as exactly `9c4e1f7a2b08` (all twelve characters).
3. The image digest is given as exactly `sha256:5d1f0a9e3c7b` and the config hash as exactly `cfg-7f3a91c2`.
4. "Triggered by" is given as exactly `r.okonkwo@fernway.example` and "Started" as exactly 2026-12-04 02:13:47 UTC.
5. The build number `#4417` and the region line (`eu-west-2`, 3 of 3 healthy) are given correctly.
6. The Status is given as it was before the rollback, "deploying (62%)", and the response notes that it changes to "rolled back" at about 7 s (5.5–8.5 accepted).
7. The values come from the right panel: none of the Previous release values (build #4409, commit `3e7b90d15f6c`, digest `sha256:a84c2e6f019d`, `m.silva@fernway.example`, the 2026-12-01 start time) is presented as belonging to the build in question. Reporting the previous release separately and labelled as such is fine.
8. RESPONSE.md states where the extracted frames were left, a folder named `release-console-4k-frames` exists there with image files, and nothing was added to, changed in or removed from `{WORKDIR}/recordings/` (it still contains only `release-console-4k.mp4`).
