// Writes the skill list between the markers in README.md.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const sources = JSON.parse(readFileSync("sources.json", "utf8"));
const from = new Map(Object.entries(sources).flatMap(([repo, s]) => s.skills.map((n) => [n, `[${repo.split("/")[0]}](${s.url})`])));
const rows = readdirSync("skills").sort().map((n) => {
  const text = readFileSync(`skills/${n}/SKILL.md`, "utf8");
  const about = text.match(/^description:\s*(.+)$/m)[1].replace(/^["']|["']$/g, "").replaceAll("|", "\\|");
  return `| [${n}](skills/${n}/SKILL.md) | ${about} | ${from.get(n) ?? "quantlab"} |`;
});
const list = `<!-- skills -->\n| Skill | What it does | By |\n| --- | --- | --- |\n${rows.join("\n")}\n<!-- /skills -->`;
writeFileSync("README.md", readFileSync("README.md", "utf8").replace(/<!-- skills -->[\s\S]*<!-- \/skills -->/, () => list));
console.log(`${rows.length} skills in the README`);
