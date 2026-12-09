#!/usr/bin/env node
// Save a markdown report to the Desktop with frontmatter.
//
//   node save-report.mjs --title "CI: flaky tests" --tags ci,flaky-tests,github-actions \
//     [--dir <working dir>] [--desktop <dir>] [--body-file <file>]   (body on stdin otherwise)
//
// Writes <desktop>/<project>-<title-slug>-<YYYY-MM-DD>.md (adding -2, -3, ... rather than
// overwriting) and prints the path. <project> is the git repo's root folder name, or the
// working directory's name outside a repo. Frontmatter: title, date, tags, directory, and
// branch / worktree when they apply. The body is written unchanged.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (!a.startsWith("--")) die(`unexpected argument: ${a}`);
  args[a.slice(2)] = process.argv[++i];
}
if (!args.title) die("--title is required");

const dir = path.resolve(args.dir || process.cwd());
const desktop = path.resolve(args.desktop || path.join(os.homedir(), "Desktop"));
const body = args["body-file"] ? fs.readFileSync(args["body-file"], "utf8") : fs.readFileSync(0, "utf8");
if (!body.trim()) die("report body is empty");

const git = (...a) => {
  try {
    return execFileSync("git", ["-C", dir, ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
};
const slug = (s) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const quote = (s) => JSON.stringify(s); // a JSON string is a valid YAML double-quoted scalar

const top = git("rev-parse", "--show-toplevel");
const project = slug(path.basename(top || dir)) || "report";
let titleSlug = slug(args.title).slice(0, 80).replace(/-+$/, "") || "report";
if (titleSlug.startsWith(project + "-")) titleSlug = titleSlug.slice(project.length + 1);

const d = new Date();
const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const tags = (args.tags || "").split(",").map(slug).filter(Boolean);

const fm = [`title: ${quote(args.title)}`, `date: ${date}`, `tags: [${tags.join(", ")}]`, `directory: ${quote(dir)}`];
if (top) {
  let branch = git("branch", "--show-current");
  if (!branch) branch = `detached@${git("rev-parse", "--short", "HEAD")}`;
  fm.push(`branch: ${/^[A-Za-z0-9._\/-][A-Za-z0-9._\/@-]*$/.test(branch) ? branch : quote(branch)}`);
  const gitDir = fs.realpathSync(path.resolve(dir, git("rev-parse", "--git-dir")));
  const common = fs.realpathSync(path.resolve(dir, git("rev-parse", "--git-common-dir")));
  if (gitDir !== common) fm.push(`worktree: ${quote(top)}`);
}
const content = `---\n${fm.join("\n")}\n---\n\n${body}`;

fs.mkdirSync(desktop, { recursive: true });
for (let n = 1; ; n++) {
  const file = path.join(desktop, `${project}-${titleSlug}-${date}${n > 1 ? `-${n}` : ""}.md`);
  try {
    fs.writeFileSync(file, content, { flag: "wx" });
    console.log(file);
    break;
  } catch (e) {
    if (e.code !== "EEXIST") throw e;
  }
}

function die(msg) {
  console.error(`save-report: ${msg}`);
  process.exit(2);
}
