#!/usr/bin/env python3
"""Compare two variants of one skill that evals/run.py has already run, and
apply the hillclimb skill's keep rule: a change is kept only when train and
test both rise by more than the noise and no floor is broken.

  HC_ROOT=/some/dir python3 evals/compare.py <base> <cand> <skill> \
      [--cases c01,c02] [--floor-margin 0.25] [--quality-floor 0.90]

Reads $HC_ROOT/runs/<skill>/<variant>/<case>/<rep>/{result,runner}.json.

- Noise, per split: the larger of the two variants' spread between repeat
  means (how far the score moves with nothing changed). "Up" is a paired gain
  above it, "down" a loss beyond it, anything else "flat".
- Floors: runner cost and wall time per run may not get worse than base by
  more than --floor-margin (a fraction; 0.25 by default). --quality-floor is
  an absolute score the candidate must hold on both splits; set it from the
  first baseline (baseline minus noise) and keep it fixed across rounds.
- Train detail lists the claims that flipped, both ways: read the fail-to-pass
  ones before keeping. Test is printed as aggregates only.
"""
import argparse, json, random, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import hc  # noqa: E402


def load(skill, variant, case):
    """Per repeat: {claim n: pass}, plus runner cost and seconds. Runs the
    judge marked harness_error, or could not grade, are left out."""
    reps = []
    d = hc.HC / "runs" / skill / variant / case
    for r in sorted(d.iterdir() if d.is_dir() else [], key=lambda p: p.name):
        try:
            j = json.loads((r / "result.json").read_text())
        except Exception:
            continue
        if not j.get("claims") or j.get("status") == "harness_error":
            continue
        try:
            ro = json.loads((r / "runner.json").read_text())
        except Exception:
            ro = {}
        reps.append({"rep": r.name, "claims": {c["n"]: bool(c["pass"]) for c in j["claims"]},
                     "cost": ro.get("total_cost_usd"), "secs": ro.get("_wall_s")})
    return reps


def score(rep):
    return sum(rep["claims"].values()) / len(rep["claims"])


def mean(a):
    return sum(a) / len(a) if a else None


def spread(by_case):
    """Gap between the highest and lowest repeat mean."""
    by_rep = {}
    for reps in by_case.values():
        for r in reps:
            by_rep.setdefault(r["rep"], []).append(score(r))
    m = [mean(v) for v in by_rep.values()]
    return max(m) - min(m) if len(m) > 1 else None


def bootstrap(diffs, n=4000, seed=20261216):
    rng = random.Random(seed)
    k = len(diffs)
    if k < 2:
        return None
    ms = sorted(mean([diffs[rng.randrange(k)] for _ in range(k)]) for _ in range(n))
    return ms[int(0.025 * n)], ms[int(0.975 * n)]


def side(skill, base, cand, cases):
    b = {c: load(skill, base, c) for c in cases}
    k = {c: load(skill, cand, c) for c in cases}
    both = [c for c in cases if b[c] and k[c]]
    if not both:
        return None
    bm = {c: mean([score(r) for r in b[c]]) for c in both}
    km = {c: mean([score(r) for r in k[c]]) for c in both}
    diffs = [km[c] - bm[c] for c in both]
    sp = [x for x in (spread({c: b[c] for c in both}), spread({c: k[c] for c in both})) if x is not None]
    noise = max(sp) if sp else None
    d = mean(diffs)
    move = "unknown" if noise is None else "up" if d > noise else "down" if d < -noise else "flat"

    def per_run(rows, key):
        v = [r[key] for c in both for r in rows[c] if r.get(key)]
        return mean(v)

    return {"n": len(both), "missing": [c for c in cases if c not in both],
            "base": mean(list(bm.values())), "cand": mean(list(km.values())), "diff": d,
            "ci": bootstrap(diffs), "noise": noise, "move": move,
            "cost": (per_run(b, "cost"), per_run(k, "cost")), "secs": (per_run(b, "secs"), per_run(k, "secs")),
            "b": b, "k": k, "bm": bm, "km": km, "both": both}


def flips(s):
    """Claims whose pass rate over repeats changed, per train case."""
    out = []
    for c in s["both"]:
        ns = sorted(set().union(*[r["claims"].keys() for r in s["b"][c] + s["k"][c]]))
        for n in ns:
            pb = mean([r["claims"][n] for r in s["b"][c] if n in r["claims"]])
            pk = mean([r["claims"][n] for r in s["k"][c] if n in r["claims"]])
            if pb is not None and pk is not None and pb != pk:
                out.append((c, n, pb, pk))
    return out


def verdict(train, test, broken):
    if broken:
        return "revert: floor broken (" + "; ".join(broken) + ")"
    if not train or not test:
        return "no verdict: a split has no paired results"
    if "unknown" in (train["move"], test["move"]):
        return "no verdict: one repeat only, so the noise is unknown"
    if "down" in (train["move"], test["move"]):
        return "revert: down beyond noise"
    if train["move"] == "up" and test["move"] == "up":
        return "keep, after reading the train wins below"
    if train["move"] == "up":
        return "revert: train up, test flat (suspect overfitting)"
    return "revert: within noise, the change bought nothing"


def f(x, p=3):
    return "n/a" if x is None else f"{x:.{p}f}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("base")
    ap.add_argument("cand")
    ap.add_argument("skill")
    ap.add_argument("--cases", default="")
    ap.add_argument("--floor-margin", type=float, default=0.25)
    ap.add_argument("--quality-floor", type=float, default=None)
    a = ap.parse_args()
    sp = json.loads((hc.EVALS / a.skill / "split.json").read_text())
    only = set(a.cases.split(",")) if a.cases else None
    res, broken = {}, []
    for split in ("train", "test"):
        cases = [c for c in sp[split] if not only or c in only]
        s = res[split] = side(a.skill, a.base, a.cand, cases)
        if not s:
            print(f"{split}: no paired results")
            continue
        ci = s["ci"]
        print(f"{split} ({s['n']} cases): {a.base} {f(s['base'])}  {a.cand} {f(s['cand'])}  "
              f"diff {s['diff']:+.3f}" + (f"  95% CI {ci[0]:+.3f} to {ci[1]:+.3f}" if ci else "")
              + f"  noise {f(s['noise'])}  -> {s['move']}")
        if s["missing"]:
            print(f"  not paired (no graded run on one side): {len(s['missing'])} case(s)"
                  + (": " + ", ".join(s["missing"]) if split == "train" else ""))
        for name, (vb, vk), unit in (("runner cost per run", s["cost"], "$"), ("runner time per run", s["secs"], "s")):
            if vb and vk:
                ch = vk / vb - 1
                bad = ch > a.floor_margin
                print(f"  {name}: {f(vb, 2)}{unit} -> {f(vk, 2)}{unit} ({ch:+.0%})" + ("  FLOOR BROKEN" if bad else ""))
                if bad:
                    broken.append(f"{split} {name} {ch:+.0%}")
            else:
                print(f"  {name}: not recorded")
        if a.quality_floor is not None and s["cand"] < a.quality_floor:
            broken.append(f"{split} score {s['cand']:.3f} below {a.quality_floor}")
    print("\nverdict:", verdict(res.get("train"), res.get("test"), broken))
    t = res.get("train")
    if t:
        fl = flips(t)
        wins = [x for x in fl if x[3] > x[2]]
        losses = [x for x in fl if x[3] < x[2]]
        for title, rows in (("train wins to read (claim pass rate went up)", wins), ("train losses (went down)", losses)):
            print(f"\n{title}: {len(rows)}")
            for c, n, pb, pk in rows:
                print(f"  {c} claim {n}: {pb:.2f} -> {pk:.2f}   "
                      f"{hc.HC}/runs/{a.skill}/{{{a.base},{a.cand}}}/{c}/*/RESPONSE.md")


if __name__ == "__main__":
    main()
