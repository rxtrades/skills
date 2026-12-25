# For agents working in this repo

One folder per skill under `skills/`, each with a `SKILL.md` that starts with `name` and `description`. The folder name and `name` are the same.

## Add a skill
1. Put it in `skills/<name>/`. Our own skill: write it here. Someone else's: check that the license lets us publish it, read every file first (a skill is a set of instructions an agent will follow), and copy it unchanged.
2. Someone else's also goes in `sources.json` (url, commit, license, skill names), with the full license text in `upstream/`.
3. Run `node scripts/check.mjs`, then `node scripts/readme.mjs` to update the list in the README.

## Never in here
Keys, tokens, email addresses, server names, home folder paths, member data, or anything about a private project. A skill that needs those stays private.

## Change a copied skill
Do not edit it in place, or the next update would overwrite it. Make our own version under a new name and say in its text where it came from.

## Update from upstream
`node scripts/update.mjs` shows what changed upstream since the commit in `sources.json`. Read the changes, then run it again with `--apply`.
