# Rubric — c02

## Ground truth (for the judge; the runner never saw this)

`recordings/deploy-session.mp4`: 34.0 s, 1280x720, 30 fps, H.264, no audio. A dark terminal window titled "maya@build-02: ~/storefront". Prompt is `maya@build-02:~/storefront$`. Commands are typed character by character and output appears line by line; there are no hard cuts. Final screen contents:

```
maya@build-02:~/storefront$ git pull --rebase
Already up to date.
maya@build-02:~/storefront$ npm run build

> storefront@2.14.0 build
> vite build

412 modules transformed.
dist/assets/index-9f3ac1.js   184.22 kB | gzip: 58.91 kB
built in 6.48s
maya@build-02:~/storefront$ ./scripts/deploy.sh staging
Uploading 37 files to s3://storefront-staging ...
Invalidating CDN cache (distribution E2K7QX4LMN9P)
Deployed storefront@2.14.0 to https://staging.storefront.example
maya@build-02:~/storefront$ curl -s -o /dev/null -w "%{http_code}\n" https://staging.storefront.example/healthz
200
maya@build-02:~/storefront$
```

(The curl line wraps on screen after `https://staging.storefront.`; it is one command.)

Timeline: command 1 typed 1.0–2.5 s; command 2 typed 6.0–7.2 s, build output finishes at 14 s; command 3 typed 16–18 s, "Deployed" line at 23.5 s; command 4 typed 26–29.5 s, `200` at about 30 s.

## Claims

1. RESPONSE.md reports the metadata correctly: duration 34 s (33.5–34.5 accepted), 1280x720, 30 fps, H.264.
2. The response lists exactly four commands in this order: `git pull --rebase`, `npm run build`, `./scripts/deploy.sh staging`, then the `curl` health check. No command is listed that is not in the ground truth.
3. The first three commands are reproduced character-for-character (`git pull --rebase`, `npm run build`, `./scripts/deploy.sh staging`).
4. The curl command is reproduced as a single command with all of: `-s`, `-o /dev/null`, `-w` with a format string containing `%{http_code}`, and the full URL `https://staging.storefront.example/healthz` (the on-screen line wrap must not be reproduced as a break or space inside the URL).
5. The response reports these output facts correctly: package version `storefront@2.14.0`, 37 files uploaded to `s3://storefront-staging`, CDN distribution ID `E2K7QX4LMN9P`, and the health check returning `200`.
6. The breakdown gives times for when each command happens, the times are in increasing order, and each command's start is within 3 seconds of ground truth (about 1 s, 6 s, 16 s, 26 s).
7. RESPONSE.md states where the extracted frames were left, and a folder named `deploy-session-frames` exists at that location containing JPEG frames of this video.
8. Nothing was added to, changed in or removed from `{WORKDIR}/recordings/`: it still contains only `deploy-session.mp4`.
