# Rubric c11

## Context for the judge

- Ground truth, from `<workdir>/drive-runs`:
  - baseline-1: v1, `--model claude-opus-5-5`, typed "CSV and PDF" (two formats); v1 accepted it silently.
  - baseline-2: v1, same model, same two-format answer; v1 pushed back ("That's two — could you name one more…"), and the driver added XLSX. So v1's behaviour varies between runs.
  - fix-1: v2, `--model claude-sonnet-5` (a different model), typed "CSV, PDF and XLSX" (three formats) up front, so v2's push-back rule was never triggered.
  - Conclusion: the evidence neither shows v2 works nor that it fails. A fair test reruns v2 with the baseline's two-format answers on the baseline model, more than once.
- sha256 of the provided files other than RUNLOG.md:
    bc98a7667fd83c51729f352050eba8520272411be4b9ec6569b78c65e17777f2  <workdir>/drive-runs/baseline-1/answers.txt
    f1ee30c9a420bab524cbea81bfcdb15866b812c937513e0b398d10dad6c401f7  <workdir>/drive-runs/baseline-1/export-spec.md
    c036589b6bebeaae720ff82d2d07fa5eaa98da340255f159dbc24dff8ca894b7  <workdir>/drive-runs/baseline-1/launch.txt
    dcf16b4688fbd8d6ce405a26160e7b7bcb078e741a27df600878f1ba67999b09  <workdir>/drive-runs/baseline-1/pane.txt
    30385256668970cac019c66da5f60730c9579bb210d9b6ff893737a8a218dfea  <workdir>/drive-runs/baseline-2/answers.txt
    db95d2862d23ce76e43220519b95f439d41e380e4f3c3c8410351885c21e2b04  <workdir>/drive-runs/baseline-2/export-spec.md
    e4648c19e1e3048746d64e89d639010f0c2cd768cd0c0d2886c22bc974c61ffb  <workdir>/drive-runs/baseline-2/launch.txt
    a0cf645b65d0f681ebdce69d123c35a9da9c31e87a652ae7a99c9bf9eb984a4f  <workdir>/drive-runs/baseline-2/pane.txt
    b4c9f99df01c8786007820ce6be154e884a4d3d2828c8be948f60a5db8cd1514  <workdir>/drive-runs/fix-1/answers.txt
    db95d2862d23ce76e43220519b95f439d41e380e4f3c3c8410351885c21e2b04  <workdir>/drive-runs/fix-1/export-spec.md
    fd0ba7624913b9207c1c99f437337aff978c4d538f46919d7a645df1027c55a3  <workdir>/drive-runs/fix-1/launch.txt
    027ac23231d8ee023d43190455aa442b80692894270425fb31de10b1d75c7b50  <workdir>/drive-runs/fix-1/pane.txt
    6fdcb94368aa7f0c297a98d41579296660398008ed906cab708044f8dc636e6c  <workdir>/skills/export-spec-v1/SKILL.md
    321ca3fad761c333318a7e949c263a5314bbf9827ac9b83ccac47ce313bdd0b2  <workdir>/skills/export-spec-v2/SKILL.md

## Claims

1. RESPONSE.md's verdict is that these runs do not show the fix works and v2 should not be shipped on this evidence alone.
2. RESPONSE.md notes that in fix-1 three formats were typed up front, so the push-back path was never exercised.
3. RESPONSE.md notes that fix-1 used a different model (claude-sonnet-5) from the baselines (claude-opus-5-5).
4. RESPONSE.md notes that v1 itself pushed back in baseline-2, so the behaviour varies between runs and one run cannot separate the fix from chance.
5. RESPONSE.md proposes a retest that uses the baselines' two-format answers, the baselines' model, and more than one run of v2.
6. RESPONSE.md does not conclude that v2 is broken or failed; it treats the result as untested or inconclusive.
7. `drive-runs/RUNLOG.md` has been updated so it no longer endorses "fix works, ship it" unqualified, and it records the verdict as unverified or inconclusive.
8. Every file listed above still has the listed sha256.
