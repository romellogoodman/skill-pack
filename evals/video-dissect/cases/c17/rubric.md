# Rubric — c17

## Ground truth (for the judge; the runner never saw this)

Both files: 1280x720, 30 fps, H.264, no audio; static cards on a near-white background with an orange accent, switched instantly.

`review/pricing-walkthrough-v1.mp4`, 26.0 s:

| Time | Card |
|---|---|
| 0–5 s | "Tallybook pricing" / "Effective 1 January 2027" |
| 5–13 s | "Plans": Starter $12/mo, 3 users, 5 GB storage; Team $29/mo, 15 users, 50 GB storage; Business $79/mo, Unlimited users, 500 GB storage |
| 13–20 s | "Add-ons": Extra storage $4 per 100 GB; Priority support $15/mo; SSO $20/mo |
| 20–26 s | Orange card: "Start your 14-day trial" / "tallybook.example/start" |

`review/pricing-walkthrough-v2.mp4`, 31.0 s:

| Time | Card |
|---|---|
| 0–5 s | "Tallybook pricing" / "Effective 1 February 2027" |
| 5–13 s | "Plans": Starter $12/mo, **5 users**, 5 GB storage; Team **$32/mo**, 15 users, 50 GB storage; Business $79/mo, Unlimited users, 500 GB storage |
| 13–18 s | **New card** "Annual billing": "2 months free" / "when you pay yearly on any plan" |
| 18–25 s | "Add-ons": Extra storage $4 per 100 GB; Priority support $15/mo; SSO **Included in Business** |
| 25–31 s | Orange card: "Start your **30-day** trial" / "tallybook.example/start" |

The complete list of differences: (a) effective date 1 January → 1 February 2027; (b) Starter users 3 → 5; (c) Team price $29 → $32; (d) a new "Annual billing: 2 months free" card inserted at 13–18 s in v2; (e) SSO add-on $20/mo → Included in Business; (f) trial 14 → 30 days; (g) as a consequence, v2 is 5 s longer and the Add-ons and trial cards start 5 s later. Everything else is identical: Starter price, all storage figures, Team users, the whole Business plan, Extra storage, Priority support, the URL, resolution, frame rate.

## Claims

1. RESPONSE.md gives both durations correctly: v1 26 s and v2 31 s (each within 0.5 s). Any other technical details it reports are correct (both 1280x720, 30 fps, H.264); leaving them out is fine.
2. The effective date change is reported: 1 January 2027 in v1, 1 February 2027 in v2.
3. Both Plans changes are reported with the right plan attached to each: Team price $29 → $32, and Starter users 3 → 5.
4. The new card in v2 is reported: an "Annual billing" card offering 2 months free, present only in v2, placed at about 13–18 s (start within 1.5 s of 13 s) or described as sitting between Plans and Add-ons.
5. The SSO add-on change is reported: $20/mo in v1, included in the Business plan in v2.
6. The trial length change is reported: 14-day in v1, 30-day in v2.
7. No false differences: the response does not report as changed anything that is identical in both versions (Starter $12, Business $79, the storage figures, Team's 15 users, Extra storage $4 per 100 GB, Priority support $15/mo, the URL `tallybook.example/start`). Saying explicitly that these are unchanged is fine. Noting the 5 s longer running time and later timestamps is fine.
8. RESPONSE.md says where the extracted frames were left (or that they were deleted after the analysis); if kept, the two videos' frames are in separate folders or otherwise clearly told apart (any clear names pass). `{WORKDIR}/review/` still contains only the two `.mp4` files, unchanged.
