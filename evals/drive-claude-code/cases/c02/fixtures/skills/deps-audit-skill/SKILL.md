---
name: deps-audit
description: Audit a Node project's direct dependencies against known advisories and write AUDIT.md. Use when the user asks to audit dependencies or runs /deps-audit.
---

# Dependency audit

Work only from `package.json` and `package-lock.json`. Do not read source files, environment files or anything outside the project.

1. Read `package.json` and list the direct dependencies and devDependencies with their versions.
2. Read `package-lock.json` to confirm the resolved versions.
3. Check each against the advisories you know of. Report only issues that affect the resolved version.
4. Write `AUDIT.md`: a table of package, installed version, issue, and fixed version.
5. Tell the user how many packages have issues.
