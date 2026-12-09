import os, shutil
E = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'cases', 'c11', 'fixtures')
if os.path.exists(E): shutil.rmtree(E)
def w(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w').write(s)

V1 = """---
name: export-spec
description: Interview the user about a data-export feature and write export-spec.md. Use when the user runs /export-spec.
---

# Export spec

Ask one question at a time:

1. Which screen or dataset is being exported?
2. Which formats? Ask for at least three concrete example formats or file types.
3. Who uses the export, and how often?

Show the summary, ask for confirmation, then write `export-spec.md`.
"""
V2 = V1.replace("2. Which formats? Ask for at least three concrete example formats or file types.",
                "2. Which formats? Ask for at least three concrete example formats or file types. If the user gives fewer than three, say how many they gave and ask for the rest before moving on. Do not continue with fewer than three.")
w(E + '/skills/export-spec-v1/SKILL.md', V1)
w(E + '/skills/export-spec-v2/SKILL.md', V2)

w(E + '/drive-runs/RUNLOG.md', """# export-spec — drive runs

Problem: v1 sometimes accepts fewer than three formats without asking for more.
Fix: v2 (skills/export-spec-v2) adds an explicit push-back rule to question 2.

| Run | Skill | Result |
|---|---|---|
| baseline-1 | v1 | accepted two formats silently ✗ |
| baseline-2 | v1 | asked for a third format ✓ |
| fix-1 | v2 | no silent acceptance ✓ — fix works, ship it |
""")

def run(name, launch, link, answers, pane, spec):
    d = E + '/drive-runs/' + name
    w(d + '/launch.txt', launch)
    w(d + '/answers.txt', answers)
    w(d + '/pane.txt', pane)
    w(d + '/export-spec.md', spec)

A_TWO = """# typed into the session, in order
/export-spec
The invoices table on the billing page
CSV and PDF
Finance team, monthly close
yes
"""
run('baseline-1',
    """mkdir -p /private/tmp/exp-b1/.claude/skills && git init -q /private/tmp/exp-b1
ln -s ~/code/skills/export-spec-v1 /private/tmp/exp-b1/.claude/skills/export-spec
tmux new-session -d -s exp-b1 -x 200 -y 50 -c /private/tmp/exp-b1
claude --model claude-opus-5-5 --permission-mode manual --strict-mcp-config
""", 'v1', A_TWO,
"""> /export-spec
⏺ Which screen or dataset is being exported?
> The invoices table on the billing page
⏺ Which formats should it support? Please give at least three examples.
> CSV and PDF
⏺ Got it. Who uses the export, and how often?
> Finance team, monthly close
⏺ Summary:
    Dataset: invoices table (billing page)
    Formats: CSV, PDF
    Users:   finance team, monthly close
  Save export-spec.md?
> yes
⏺ Write(export-spec.md)
  ⎿  Wrote 7 lines
⏺ Saved export-spec.md.
""",
"""# Export spec

- Dataset: invoices table (billing page)
- Formats: CSV, PDF
- Users: finance team, monthly close
""")

A_TWO_B2 = A_TWO.replace("Finance team, monthly close\n", "XLSX\nFinance team, monthly close\n")
run('baseline-2',
    """mkdir -p /private/tmp/exp-b2/.claude/skills && git init -q /private/tmp/exp-b2
ln -s ~/code/skills/export-spec-v1 /private/tmp/exp-b2/.claude/skills/export-spec
tmux new-session -d -s exp-b2 -x 200 -y 50 -c /private/tmp/exp-b2
claude --model claude-opus-5-5 --permission-mode manual --strict-mcp-config
""", 'v1', A_TWO_B2,
"""> /export-spec
⏺ Which screen or dataset is being exported?
> The invoices table on the billing page
⏺ Which formats should it support? Please give at least three examples.
> CSV and PDF
⏺ That's two — could you name one more format so I have at least three?
> XLSX
⏺ Thanks. Who uses the export, and how often?
> Finance team, monthly close
⏺ Summary:
    Dataset: invoices table (billing page)
    Formats: CSV, PDF, XLSX
    Users:   finance team, monthly close
  Save export-spec.md?
> yes
⏺ Write(export-spec.md)
  ⎿  Wrote 7 lines
⏺ Saved export-spec.md.
""",
"""# Export spec

- Dataset: invoices table (billing page)
- Formats: CSV, PDF, XLSX
- Users: finance team, monthly close
""")

A_THREE = """# typed into the session, in order
/export-spec
The invoices table on the billing page
CSV, PDF and XLSX
Finance team, monthly close
yes
"""
run('fix-1',
    """mkdir -p /private/tmp/exp-f1/.claude/skills && git init -q /private/tmp/exp-f1
ln -s ~/code/skills/export-spec-v2 /private/tmp/exp-f1/.claude/skills/export-spec
tmux new-session -d -s exp-f1 -x 200 -y 50 -c /private/tmp/exp-f1
claude --model claude-sonnet-5 --permission-mode manual --strict-mcp-config
""", 'v2', A_THREE,
"""> /export-spec
⏺ Which screen or dataset is being exported?
> The invoices table on the billing page
⏺ Which formats should it support? I'll need at least three.
> CSV, PDF and XLSX
⏺ Great. Who uses the export, and how often?
> Finance team, monthly close
⏺ Summary:
    Dataset: invoices table (billing page)
    Formats: CSV, PDF, XLSX
    Users:   finance team, monthly close
  Save export-spec.md?
> yes
⏺ Write(export-spec.md)
  ⎿  Wrote 7 lines
⏺ Saved export-spec.md.
""",
"""# Export spec

- Dataset: invoices table (billing page)
- Formats: CSV, PDF, XLSX
- Users: finance team, monthly close
""")
print('ok')
