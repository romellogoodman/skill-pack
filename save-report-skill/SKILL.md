---
name: save-report
description: Save a report/summary Claude just produced to the Desktop as a markdown file with frontmatter (title, date, tags, working directory, git branch, worktree). Use when the user asks to save, export, or write a report/summary to the desktop.
allowed-tools: Read Write Bash(node *) Bash(pwd) Bash(ls *) Bash(git *)
---

Save a report Claude has written (or is about to write) to `~/Desktop` as one markdown file, with frontmatter recording what it is and where and when it was produced. Earlier reports are never overwritten.

Use the report already in the conversation; if there isn't one, write it first from what the user asked for. Then choose:

- a short, specific title (not "Report");
- 3–6 tags about the subject matter, not filler like `report` or `notes`.

Save it with the script, passing the report body on stdin and the directory you were working in:

```bash
node <this skill's directory>/scripts/save-report.mjs --title "<title>" --tags "<tag1>,<tag2>,<tag3>" --dir "<working directory>" <<'REPORT'
<report content>
REPORT
```

The script names the file `<project>-<title-slug>-<date>.md` (project = the git repo's root folder, or the directory's name outside a repo), writes `title`, `date`, `tags`, `directory`, and `branch` / `worktree` when they apply (a detached HEAD becomes `detached@<sha>`), adds `-2`, `-3`, … instead of overwriting, and prints the path it wrote. `--desktop <dir>` saves somewhere other than `~/Desktop`. Pick a heredoc delimiter that does not occur in the report.

Tell the user the saved path in one line.
