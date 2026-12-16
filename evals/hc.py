#!/usr/bin/env python3
"""Runner helpers for the skill evals.

  hc.py split [--test-target N] [skill...]
                                   add new cases to evals/<skill>/split.json (1 in 3 to test, stratified by
                                   difficulty, fixed seed); with --test-target, enough new cases go to test to
                                   bring it up to N. Earlier assignments never change.
  hc.py prep <variant> [skill...]  snapshot each skill as <variant> and lay out clean run directories
  hc.py args <variant> [skill...]  print the JSON args for the run workflow

Run directories and skill snapshots live under $HC_ROOT (outside the repo), so
the system under test works nowhere near the rubrics.
"""
import json, os, random, shutil, sys, tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
EVALS = REPO / "evals"
HC = Path(os.environ.get("HC_ROOT") or Path(tempfile.gettempdir()) / "skill-pack-hc")
REPEATS = 3
SEED = 20261207


def skills(argv):
    if argv:
        return argv
    return sorted(p.name for p in EVALS.iterdir() if (p / "cases").is_dir())


def split(names=(), test_target=None):
    """Split cases not yet in split.json. Earlier assignments never change; a
    later batch of cases is split on its own with the same rule (1 in 3 to test,
    at least one per difficulty). With test_target, the batch sends enough cases
    to test to bring the test set up to that size (still at least one per
    difficulty where the batch has room)."""
    for s in skills(list(names)):
        out = EVALS / s / "split.json"
        sp = json.loads(out.read_text()) if out.exists() else {"seed": SEED, "train": [], "test": []}
        known = set(sp["train"]) | set(sp["test"])
        new = sorted(c.name for c in (EVALS / s / "cases").iterdir() if c.is_dir() and c.name not in known)
        if not new:
            print(f"{s}: no new cases")
            continue
        by = {}
        for c in new:
            d = json.loads((EVALS / s / "cases" / c / "meta.json").read_text()).get("difficulty", "medium")
            by.setdefault(d, []).append(c)
        rng = random.Random(f"{SEED}-{s}-{len(known)}")
        test = []
        for d in sorted(by):
            rng.shuffle(by[d])
            test.append(by[d].pop())
        rest = [c for d in sorted(by) for c in by[d]]
        rng.shuffle(rest)
        want = round(len(new) / 3)
        if test_target is not None:
            want = max(0, min(len(new), test_target - len(sp["test"])))
            test = test[:want]
        while len(test) < want and rest:
            test.append(rest.pop())
        test = test[:want]
        sp["test"] = sorted(sp["test"] + test)
        sp["train"] = sorted(sp["train"] + [c for c in new if c not in test])
        out.write_text(json.dumps(sp, indent=2) + "\n")
        print(f"{s}: train {len(sp['train'])} / test {len(sp['test'])}")


def prep(variant, names, splits=("train", "test")):
    for s in skills(names):
        vdir = HC / "variants" / s / variant
        if not vdir.exists():
            shutil.copytree(REPO / f"{s}-skill", vdir)
        sp = json.loads((EVALS / s / "split.json").read_text())
        for c in [c for k in splits for c in sp[k]]:
            for r in range(1, REPEATS + 1):
                run = HC / "runs" / s / variant / c / str(r)
                if run.exists():
                    shutil.rmtree(run)
                work = run / "work"
                fx = EVALS / s / "cases" / c / "fixtures"
                if fx.is_dir():
                    shutil.copytree(fx, work, symlinks=True)
                else:
                    work.mkdir(parents=True)
                # fixtures that are git repositories are stored with `dot-git` in place of `.git`
                for g in sorted(work.rglob("dot-git"), key=lambda q: -len(q.parts)):
                    g.rename(g.with_name(".git"))
                task = (EVALS / s / "cases" / c / "task.md").read_text().replace("{WORKDIR}", str(work))
                (run / "TASK.md").write_text(task)
        print(f"{s}: {variant} ready")


def args(variant, names):
    out = {"hc": str(HC), "evals": str(EVALS), "variant": variant, "repeats": REPEATS, "skills": {}}
    for s in skills(names):
        sp = json.loads((EVALS / s / "split.json").read_text())
        out["skills"][s] = {"train": sp["train"], "test": sp["test"]}
    print(json.dumps(out))


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "split":
        rest = sys.argv[2:]
        tt = None
        if "--test-target" in rest:
            i = rest.index("--test-target")
            tt = int(rest[i + 1])
            rest = rest[:i] + rest[i + 2:]
        split(rest, tt)
    elif cmd == "prep":
        prep(sys.argv[2], sys.argv[3:])
    elif cmd == "args":
        args(sys.argv[2], sys.argv[3:])
