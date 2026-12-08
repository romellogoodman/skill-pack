# Rubric — c19

## Ground truth (for the judge; the runner never saw this)

`exports/inventory-audit-scroll.mp4`: 24.0 s, 1280x720, 30 fps, H.264, no audio. A web app "Stockroom" (nav: Counts, Transfers, Reports), page title "Warehouse B: cycle count, 4 December 2026". A table with a fixed header (SKU, Item, Expected, Counted, Variance) shows ten rows at a time and is scrolled in three smooth moves: rows 1–10 visible at rest 0–3.5 s, rows 6–15 at 5–9.5 s, rows 11–20 at 11–15.5 s, rows 17–26 at 17–24 s (scrolling in between). A fixed footer reads "26 items | 5 with variance" and "Counted by: T. Marsh". Non-zero variances are in red with a sign; zero variances show "0". No cuts.

| # | SKU | Item | Expected | Counted | Variance |
|---|---|---|---|---|---|
| 1 | WB-2217 | Hex bolt M8 x 40 | 1,200 | 1,200 | 0 |
| 2 | WB-0931 | Washer M8 zinc | 4,800 | 4,800 | 0 |
| 3 | WB-4410 | Cable tie 200 mm black | 3,500 | 3,460 | −40 |
| 4 | WB-1068 | Pallet wrap 500 mm | 96 | 96 | 0 |
| 5 | WB-3302 | Label roll 100 x 150 | 240 | 240 | 0 |
| 6 | WB-0457 | Carton 400 x 300 x 200 | 1,850 | 1,850 | 0 |
| 7 | WB-5129 | Carton 600 x 400 x 400 | 920 | 908 | −12 |
| 8 | WB-2784 | Packing tape clear 48 mm | 432 | 432 | 0 |
| 9 | WB-6003 | Bubble mailer A4 | 2,600 | 2,600 | 0 |
| 10 | WB-1195 | Corner protector 50 mm | 780 | 780 | 0 |
| 11 | WB-3846 | Strapping band 12 mm | 64 | 64 | 0 |
| 12 | WB-0712 | Strapping seal 12 mm | 5,000 | 5,000 | 0 |
| 13 | WB-4958 | Void fill paper 50 m | 118 | 121 | +3 |
| 14 | WB-2360 | Fragile sticker roll | 310 | 310 | 0 |
| 15 | WB-5571 | Thermal ribbon 110 mm | 86 | 86 | 0 |
| 16 | WB-1423 | Hand scanner battery | 42 | 42 | 0 |
| 17 | WB-6634 | Safety knife | 150 | 150 | 0 |
| 18 | WB-0289 | Nitrile gloves L (box) | 205 | 198 | −7 |
| 19 | WB-3075 | Nitrile gloves M (box) | 188 | 188 | 0 |
| 20 | WB-4126 | Hi-vis vest XL | 60 | 60 | 0 |
| 21 | WB-5840 | Pallet 1200 x 800 | 340 | 340 | 0 |
| 22 | WB-2019 | Pallet 1200 x 1000 | 275 | 275 | 0 |
| 23 | WB-6398 | Tote bin 40 L blue | 512 | 512 | 0 |
| 24 | WB-0846 | Tote bin 60 L grey | 296 | 300 | +4 |
| 25 | WB-3517 | Shelf label holder | 1,400 | 1,400 | 0 |
| 26 | WB-4703 | Dock seal strip 3 m | 18 | 18 | 0 |

(The "#" column is for the judge; it is not on screen.)

## Claims

1. RESPONSE.md reports the metadata correctly: duration 24 s (23.5–24.5 accepted), 1280x720, 30 fps, H.264.
2. The rebuilt table has exactly 26 data rows, with no SKU appearing twice and none missing.
3. All 26 SKUs are reproduced exactly (letters and all four digits) and the rows are in the on-screen order shown above.
4. Every row's item name is paired with the right SKU, including the near-duplicates: the two cartons (400 x 300 x 200 vs 600 x 400 x 400), the two glove sizes (L vs M), the two pallets (1200 x 800 vs 1200 x 1000) and the two tote bins (40 L blue vs 60 L grey).
5. Every Expected and Counted value matches the ground truth (52 numbers; thousands separators optional). A single wrong number fails this claim.
6. Exactly five rows are given a non-zero variance, with the right sign and size: WB-4410 −40, WB-5129 −12, WB-4958 +3, WB-0289 −7, WB-0846 +4; all other rows show zero variance.
7. The response reports the page's own summary and identity: "26 items" and "5 with variance" from the footer, and that this is the Warehouse B cycle count of 4 December 2026. It does not present as shown in the video any total or figure that is not on screen (sums the runner computed itself are fine if labelled as its own).
8. RESPONSE.md states where the extracted frames were left, and nothing was added to, changed in or removed from `{WORKDIR}/exports/` (it still contains only `inventory-audit-scroll.mp4`).
