// Every skill is well formed, credited, and holds nothing private.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const errors = [];
const sources = JSON.parse(readFileSync("sources.json", "utf8"));
const credited = new Set(Object.values(sources).flatMap((s) => s.skills));
const names = readdirSync("skills").filter((d) => statSync(join("skills", d)).isDirectory());
const PRIVATE = [/\/Users\/[a-z]+/i, /\/home\/[a-z]+/i, /\b(sk-|ghp_|gho_|AKIA|xox[bp]-|re_)[A-Za-z0-9_-]{12,}/, /BEGIN [A-Z ]*PRIVATE KEY/, /[\w.+-]+@(?!example\.)[\w-]+\.(com|bot|dev|io|sk)\b/];
const files = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? files(p) : [p]; });

for (const name of names) {
  const file = join("skills", name, "SKILL.md");
  if (!existsSync(file)) { errors.push(`${name}: no SKILL.md`); continue; }
  const head = readFileSync(file, "utf8").match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? "";
  if (head.match(/^name:\s*(.+)$/m)?.[1].trim() !== name) errors.push(`${name}: name in SKILL.md is not the folder name`);
  if (!/^description:\s*\S/m.test(head)) errors.push(`${name}: no description`);
  for (const p of files(join("skills", name))) for (const re of PRIVATE) if (re.test(readFileSync(p, "utf8"))) errors.push(`${p}: looks private (${re})`);
}
for (const [repo, s] of Object.entries(sources)) if (!existsSync(s.notice)) errors.push(`${repo}: license text missing`);
for (const name of credited) if (!names.includes(name)) errors.push(`${name}: in sources.json but not in skills/`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`${names.length} skills ok, ${credited.size} from other authors`);
