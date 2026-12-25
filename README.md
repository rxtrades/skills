# Skills

The skills our AI agents use to build and check our products, in one place. They work in Claude Code, Codex, Cursor and other agents that read `SKILL.md` files.

## Install

```bash
npx skills add MadTheVillain/skills
```

One skill only:

```bash
npx skills add MadTheVillain/skills --skill better-layout
```

## Skills

<!-- skills -->
| Skill | What it does | By |
| --- | --- | --- |
| [afk](skills/afk/SKILL.md) | Works through a project while you're away, finding improvements and new ideas, building the best of them on a local branch and leaving a report for when you're back. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [better-accessibility](skills/better-accessibility/SKILL.md) | Reviews and fixes keyboard and focus behavior, ARIA, accessible names, forms, screen-reader announcements, motion and zoom against WCAG 2.2. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [better-colors](skills/better-colors/SKILL.md) | Builds and checks color systems by generating palettes, naming semantic tokens, converting between formats and measuring contrast. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [better-interface](skills/better-interface/SKILL.md) | Reviews a screen, flow or whole interface across accessibility, layout, writing, typography, color, UI polish and motion, and returns one ranked report. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [better-layout](skills/better-layout/SKILL.md) | Sets grouping, alignment, reading order, responsive structure and room for translated text, so a layout holds up when it is resized, translated or mirrored. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [better-motion](skills/better-motion/SKILL.md) | Decides what should animate and builds it, with exact values for duration, easing, scale and distance and recipes for enters, exits, icon swaps, shared layout animation and drag. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [better-typography](skills/better-typography/SKILL.md) | Sets and reviews how text renders, from the type scale and spacing to font features, wrapping, truncation and punctuation. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [better-ui](skills/better-ui/SKILL.md) | Polishes surfaces and icons with exact values for border radius, optical alignment, shadows and icon states. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [better-writing](skills/better-writing/SKILL.md) | Writes and reviews interface copy, from labels and errors to empty states and confirmations, so it matches the product's voice and tells people what to do next. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [break](skills/break/SKILL.md) | Renders a component you choose under every scenario that can reach it on a temporary page and stress tests it. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [build-design](skills/build-design/SKILL.md) | Builds UI from a Figma file or a design image so it matches the design, using the project's existing tokens and components. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [explain-interface](skills/explain-interface/SKILL.md) | Explains how a website, a visual effect or an animation was built, from a live URL or a screenshot. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [interface-review](skills/interface-review/SKILL.md) | Reviews a branch, pull request or uncommitted change for the interface problems it introduced or regressed, across accessibility, layout, writing, typography, color, UI and motion. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [state-machine](skills/state-machine/SKILL.md) | Renders every state of a component you choose on a throwaway page, with mock data and a switcher, so you can work on each state. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [upskill](skills/upskill/SKILL.md) | Studies a project and your past agent sessions on it, proposes the skills, hooks and automations that would have saved you the most time, then builds the ones you pick. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [variant](skills/variant/SKILL.md) | Builds multiple variants of a component you're working on and helps you iterate and pick one. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
| [viewport-audit](skills/viewport-audit/SKILL.md) | Audits your app at every width from phone to desktop, fixes what breaks or looks awkward and saves annotated before and after screenshots to your desktop. | [jakubkrehel](https://github.com/jakubkrehel/skills) |
<!-- /skills -->

## Add or update

`AGENTS.md` has the steps. `node scripts/check.mjs` checks every skill, and `node scripts/update.mjs` shows what changed at the original authors.

## Credit

The first skills here were written by [Jakub Krehel](https://jakub.kr/) and are copied unchanged from [jakubkrehel/skills](https://github.com/jakubkrehel/skills) under the MIT license. `sources.json` lists where each copied skill comes from.
