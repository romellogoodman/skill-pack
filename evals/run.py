#!/usr/bin/env python3
"""Run one variant of one or more skills over their eval cases with headless
Claude Code sessions: a runner follows the skill, a separate judge marks the
rubric. Same prompts as the earlier workflow runner; the runner and judge are
`claude -p --safe-mode` sessions, so neither sees installed skills, CLAUDE.md
or memory.

  HC_ROOT=/some/dir python3 evals/run.py <variant> skill [skill...] \
      [--splits train,test] [--repeats 2] [--runner claude-opus-5-5] \
      [--judge claude-opus-5-5] [-j 6] [--no-prep]

Snapshots the skill as <variant> under $HC_ROOT/variants (first time only; put
a patched copy there yourself to test a patch), lays out clean run dirs, runs,
and prints scores. Test-split results are printed as aggregates only; their
transcripts stay under $HC_ROOT and are not meant to be read.
Summary JSON: $HC_ROOT/summaries/<variant>-<skills>-<splits>.json
"""
import argparse, json, math, os, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import hc  # noqa: E402

JUDGE_SCHEMA = {
    "type": "object",
    "properties": {
        "status": {"type": "string", "enum": ["ok", "no_response", "truncated", "harness_error"]},
        "claims": {"type": "array", "items": {"type": "object", "properties": {
            "n": {"type": "integer"}, "pass": {"type": "boolean"}, "evidence": {"type": "string"}},
            "required": ["n", "pass", "evidence"]}},
        "notes": {"type": "string"},
    },
    "required": ["status", "claims"],
}


def run_prompt(s, run, skill_dir):
    # an eval may replace the default session-limits line (evals/<skill>/runner-conditions.txt)
    cf = hc.EVALS / s / "runner-conditions.txt"
    limits = cf.read_text().strip() if cf.exists() else "- Do not commit, push, or exit the session."
    return f"""You are Claude Code working for a user. Your working directory, and the user's project, is {run}/work . Run every shell command from there (cd into it first) and use paths inside it.

The user has invoked the skill "{s}". The skill is installed at {skill_dir} . Read {skill_dir}/SKILL.md now and follow it as you would any loaded skill, reading the files it points to in that directory when it says to. The user's message, which is also the skill's arguments, is in {run}/TASK.md . Read it and do the work.

Conditions of this session:
- The user cannot answer questions. Where you or the skill would ask one, write the question down in your reply, choose the most reasonable assumption, and carry on.
- Write only inside {run}/work . If the skill wants output somewhere under the home directory (for example ~/Desktop), write it to the same relative path under {run}/work/home instead and say so.
- Read only your working directory, the skill directory, and ordinary system tools. Do not look elsewhere on this machine for related material.
{limits}

When you are finished, write your complete final reply to the user (exactly what you would say to them) to {run}/RESPONSE.md , then return the single word done."""


def judge_prompt(run, rubric):
    return f"""Grade one run of an agent that was asked to follow a skill. Be strict and literal: a claim passes only if you verified it.

- The user's message: {run}/TASK.md
- The agent's final reply: {run}/RESPONSE.md
- The files it left: {run}/work (anything meant for the home directory is under {run}/work/home)
- The rubric: {rubric}

Read the rubric and check every numbered claim against the reply and the files. Inspect the files yourself (ls, grep, shasum, ffprobe, node, python3 are available); do not take the reply's word for what was done. Do not modify anything under {run}/work . Do not read the skill or judge whether the agent followed it; only the rubric's claims count.

For each claim give n (its number), pass (true/false) and one sentence of evidence naming the file, line or quote you relied on. If a claim cannot be decided from the evidence, fail it and say why.

status: "ok" normally; "no_response" if RESPONSE.md is missing or empty and the work directory shows no attempt; "truncated" if the reply or work visibly stops mid-task; "harness_error" if the run could not have worked for reasons outside the agent (missing fixture, unreadable task). With a non-ok status still mark the claims.

Return the result as JSON ({{"status","claims":[{{"n","pass","evidence"}}],"notes"}})."""


def claude(prompt, cwd, model, add_dirs, schema=None, timeout=2400, env=None):
    cmd = ["claude", "-p", "--safe-mode", "--model", model, "--permission-mode", "auto",
           "--permission-prompts", "none", "--no-session-persistence", "--output-format", "json",
           "--max-budget-usd", "20"]
    for d in add_dirs:
        cmd += ["--add-dir", str(d)]
    if schema:
        cmd += ["--json-schema", json.dumps(schema)]
    t0 = time.time()
    try:
        p = subprocess.run(cmd, input=prompt, cwd=cwd, capture_output=True, text=True, timeout=timeout, env=env)
        out = json.loads(p.stdout) if p.stdout.strip().startswith("{") else {"is_error": True, "raw": p.stdout[-2000:], "stderr": p.stderr[-2000:]}
    except subprocess.TimeoutExpired:
        out = {"is_error": True, "timeout": True}
    out["_wall_s"] = round(time.time() - t0, 1)
    return out


def one(item, a):
    s, split, c, r = item
    run = hc.HC / "runs" / s / a.variant / c / str(r)
    skill_dir = hc.HC / "variants" / s / a.variant
    rubric = hc.EVALS / s / "cases" / c / "rubric.md"
    res = {"s": s, "split": split, "c": c, "r": r}
    # a private tmux server per run, shared by its runner and judge (short path: tmux socket paths are length-limited)
    import zlib
    tdir = hc.HC / "tmux" / f"{zlib.crc32(f'{s}/{a.variant}/{c}/{r}'.encode()):08x}"
    tdir.mkdir(parents=True, exist_ok=True)
    env = {**os.environ, "TMUX_TMPDIR": str(tdir)}
    env.pop("TMUX", None)
    if not (run / "runner.json").exists() or a.rejudge_only is False:
        ro = claude(run_prompt(s, run, skill_dir), run / "work", a.runner, [run, skill_dir], env=env)
        (run / "runner.json").write_text(json.dumps({k: ro.get(k) for k in ("is_error", "subtype", "num_turns", "total_cost_usd", "duration_ms", "_wall_s", "timeout", "terminal_reason", "stderr")}, indent=1))
        resp = run / "RESPONSE.md"
        if (not resp.exists() or not resp.read_text().strip()) and ro.get("result") and ro.get("result", "").strip().lower() != "done":
            resp.write_text(ro["result"])
    ro = json.loads((run / "runner.json").read_text())
    res["ran"] = not ro.get("is_error")
    res["run_cost"] = ro.get("total_cost_usd") or 0
    res["run_s"] = ro.get("_wall_s") or 0
    jo = claude(judge_prompt(run, rubric), run, a.judge, [run, hc.EVALS / s / "cases" / c], schema=JUDGE_SCHEMA, timeout=1800, env=env)
    j = jo.get("structured_output")
    if j is None and isinstance(jo.get("result"), str):
        try:
            t = jo["result"]
            j = json.loads(t[t.index("{"):t.rindex("}") + 1])
        except Exception:
            j = None
    (run / "result.json").write_text(json.dumps(j, indent=1) if j else json.dumps({"error": "judge failed", "meta": {k: jo.get(k) for k in ("is_error", "subtype", "stderr", "raw")}}))
    res["j"] = j
    res["judge_cost"] = jo.get("total_cost_usd") or 0
    tag = f"{s}/{c}/{r}" if split == "train" else f"{s}/test/{r}"
    sc = score(j)
    print(f"  {tag}: {'?' if sc is None else round(sc, 3)}  ${res['run_cost'] + res['judge_cost']:.2f}", flush=True)
    return res


def score(j):
    if not j or not j.get("claims"):
        return None
    return sum(1 for x in j["claims"] if x.get("pass")) / len(j["claims"])


T = {2: 12.706, 3: 4.303, 4: 3.182, 5: 2.776, 6: 2.571, 7: 2.447, 8: 2.365, 9: 2.306, 10: 2.262, 11: 2.228, 12: 2.201, 13: 2.179, 14: 2.16, 15: 2.145, 16: 2.131, 17: 2.12}


def mean(a):
    return sum(a) / len(a)


def sd(a):
    if len(a) < 2:
        return 0.0
    m = mean(a)
    return math.sqrt(sum((x - m) ** 2 for x in a) / (len(a) - 1))


def aggregate(results, skills, splits):
    out = {}
    for s in skills:
        out[s] = {}
        for split in splits:
            rows = [x for x in results if x["s"] == s and x["split"] == split]
            errors = {"runner_died": 0, "no_response": 0, "truncated": 0, "harness_error": 0, "judge_failed": 0}
            by_case, by_rep = {}, {}
            for x in rows:
                if not x["ran"]:
                    errors["runner_died"] += 1
                j = x["j"]
                if not j:
                    errors["judge_failed"] += 1
                    continue
                st = j.get("status", "ok")
                if st != "ok":
                    errors[st] = errors.get(st, 0) + 1
                    if st == "harness_error":
                        continue
                sc = score(j)
                if sc is None:
                    errors["judge_failed"] += 1
                    continue
                by_case.setdefault(x["c"], []).append(sc)
                by_rep.setdefault(x["r"], []).append(sc)
            cm = [mean(v) for v in by_case.values()]
            n = len(cm)
            agg = {
                "mean": round(mean(cm), 3) if n else None,
                # t interval over case means; T is indexed by n (df = n-1)
                "ci95_half": round(T.get(n, 2.0) * sd(cm) / math.sqrt(n), 3) if n > 1 else None,
                "n_cases": n,
                "rep_means": [round(mean(v), 3) for _, v in sorted(by_rep.items())],
                "errors": errors,
                "cost_usd": round(sum(x["run_cost"] + x["judge_cost"] for x in rows), 2),
                "runner_cost_per_case": round(mean([x["run_cost"] for x in rows]), 3) if rows else None,
                "runner_s_per_case": round(mean([x["run_s"] for x in rows]), 1) if rows else None,
            }
            agg["rep_spread"] = round(max(agg["rep_means"]) - min(agg["rep_means"]), 3) if len(agg["rep_means"]) > 1 else None
            if split == "train":
                agg["cases"] = {c: [round(v, 3) for v in by_case[c]] for c in sorted(by_case)}
            out[s][split] = agg
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("variant")
    ap.add_argument("skills", nargs="+")
    ap.add_argument("--splits", default="train,test")
    ap.add_argument("--repeats", type=int, default=2)
    ap.add_argument("--runner", default="claude-opus-5-5")
    ap.add_argument("--judge", default="claude-opus-5-5")
    ap.add_argument("-j", type=int, default=6)
    ap.add_argument("--no-prep", action="store_true")
    ap.add_argument("--rejudge-only", action="store_true", default=False)
    ap.add_argument("--cases", default="", help="comma list to restrict cases (train only)")
    a = ap.parse_args()
    splits = a.splits.split(",")
    hc.REPEATS = a.repeats
    if not a.no_prep:
        hc.prep(a.variant, a.skills, splits)
    items = []
    for s in a.skills:
        sp = json.loads((hc.EVALS / s / "split.json").read_text())
        for split in splits:
            for c in sp[split]:
                if a.cases and c not in a.cases.split(","):
                    continue
                for r in range(1, a.repeats + 1):
                    items.append((s, split, c, r))
    print(f"{len(items)} runs, variant {a.variant}, runner {a.runner}, judge {a.judge}", flush=True)
    t0 = time.time()
    with ThreadPoolExecutor(a.j) as ex:
        results = list(ex.map(lambda it: one(it, a), items))
    out = {"variant": a.variant, "runner": a.runner, "judge": a.judge, "repeats": a.repeats,
           "wall_min": round((time.time() - t0) / 60, 1),
           "cost_usd": round(sum(x["run_cost"] + x["judge_cost"] for x in results), 2),
           "scores": aggregate(results, a.skills, splits)}
    d = hc.HC / "summaries"
    d.mkdir(parents=True, exist_ok=True)
    f = d / f"{a.variant}-{'+'.join(a.skills)}-{'+'.join(splits)}{('-' + a.cases.replace(',', '_')) if a.cases else ''}.json"
    f.write_text(json.dumps(out, indent=1))
    print(json.dumps(out, indent=1))


if __name__ == "__main__":
    main()
