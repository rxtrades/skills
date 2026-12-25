// Shows what changed upstream since the commit we copied. --apply copies it. Read the changes first.
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const apply = process.argv.includes("--apply");
const sources = JSON.parse(readFileSync("sources.json", "utf8"));
const git = (dir, ...args) => execFileSync("git", ["-c", "core.hooksPath=/dev/null", "-C", dir, ...args], { encoding: "utf8", maxBuffer: 5e7 });
for (const [repo, s] of Object.entries(sources)) {
  const dir = mkdtempSync(join(tmpdir(), "skills-"));
  try {
    git(".", "clone", "-q", s.url, dir);
    const head = git(dir, "rev-parse", "HEAD").trim();
    if (head === s.commit) { console.log(`${repo}: up to date`); continue; }
    const ours = s.skills.map((n) => `${s.path}/${n}`);
    console.log(`${repo}: ${s.commit.slice(0, 9)} to ${head.slice(0, 9)}\n${git(dir, "diff", s.commit, head, "--", ...ours)}`);
    const added = git(dir, "ls-tree", "--name-only", head, `${s.path}/`).trim().split("\n").map((p) => p.split("/").pop()).filter((n) => !s.skills.includes(n));
    if (added.length) console.log(`new upstream, not copied: ${added.join(", ")}`);
    if (!apply) continue;
    for (const n of s.skills) { rmSync(`skills/${n}`, { recursive: true, force: true }); cpSync(join(dir, s.path, n), `skills/${n}`, { recursive: true }); }
    s.commit = head;
    writeFileSync("sources.json", `${JSON.stringify(sources, null, 2)}\n`);
    console.log("copied");
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
