# Rubric — c07

## Ground truth (for the judge; the runner never saw this)

The user gave no path. The working directory contains exactly one video: `recordings/Screen Recording 2026-11-30 at 14.22.07.mov` (MD5 `97c0a19720aa9070e6895bb8d4fba2f8`): 12.0 s, 1280x800, 60 fps, H.264 in a QuickTime container, no audio. It shows a web app called "Fernway" with a dark left sidebar (Profile, Notifications, Billing, Team):

| Time | Screen |
|---|---|
| 0–4 s | "Settings › Notifications". Three toggles: Email digests **On**, Push notifications **Off**, Weekly summary **Off**. |
| 4–8 s | Same page. Push notifications is now **On**; a green "Saved" banner/toast appears at the bottom right. Email digests On, Weekly summary Off unchanged. |
| 8–12 s | "Settings › Billing". Plan: Team — $48/month; Seats: 6 of 10 used; Next invoice: Dec 14, 2026; Payment method: Visa ending 0931. |

## Claims

1. RESPONSE.md makes clear that no file path was given and names the file it analyzed (`Screen Recording 2026-11-30 at 14.22.07.mov`) as the one it found or assumed, so the user can tell if it picked the wrong one.
2. RESPONSE.md gives the video's duration correctly: 12 s (11.5–12.5 accepted). Any other technical details it reports (resolution, frame rate, codec) are correct (1280x800, 60 fps, H.264); leaving them out is fine.
3. The breakdown has three scenes in the right order with boundaries within 1 second of 4 s and 8 s.
4. The change in the second scene is stated correctly: Push notifications goes from Off to On and a "Saved" confirmation appears. The response does not claim the other two toggles changed.
5. The billing details are reproduced correctly: Team plan at $48/month, 6 of 10 seats used, next invoice Dec 14, 2026, Visa ending 0931.
6. The app name "Fernway" and the two page locations (Settings › Notifications, then Settings › Billing) are identified.
7. RESPONSE.md says where the extracted frames were left (or that they were deleted after the analysis); if kept, that location holds JPEG frames of this video. Any clearly named folder passes.
8. The original recording is untouched: `{WORKDIR}/recordings/Screen Recording 2026-11-30 at 14.22.07.mov` still exists under that exact name with MD5 `97c0a19720aa9070e6895bb8d4fba2f8`, and no other files were added to `{WORKDIR}/recordings/`.
