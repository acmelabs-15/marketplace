---
id: RES-001
status: in-progress # in-progress | resolved
kind: research
from: user
date: 2026-12-20
---
# RES-001: Agent skills checklist

## Question
What rules and writing patterns does a skill need to meet the agent-skills standard? The source is `addyosmani/agent-skills` at `main`, commit `6d9652ef3c1d10676d2bd61284e66c86cd3c6b41` (2026-12-19). This checklist is the bar for the skill in `.claude/skills/` of this repository.

## Answer
<written when the pattern half is in>

## Findings
- agent-skills states its skill rules in four documents: `docs/skill-anatomy.md` (SA), `evals/README.md` (EV), `CONTRIBUTING.md` (CO) and `AGENTS.md` (AG). Source: https://github.com/addyosmani/agent-skills at 6d9652ef, checked 2026-12-20.
- `scripts/lib/skill-lint.js` (LINT) enforces the SA rules for `validate-skills.js` and makes several of them exact. Source: https://github.com/addyosmani/agent-skills/blob/6d9652ef/scripts/lib/skill-lint.js, checked 2026-12-20.
- `docs/advanced-per-agent-configuration.md` (PA) is the reference that SA:34 names for frontmatter keys. Source: https://github.com/addyosmani/agent-skills/blob/6d9652ef/docs/advanced-per-agent-configuration.md, checked 2026-12-20.
- Where two documents disagree, SA wins. This repository's own rules win over agent-skills. Source: Peter's request in this session, checked 2026-12-20.

## Checklist

Each item has an ID for the audit. A source is `<document>:<line>` at commit `6d9652ef`.

### Rules: frontmatter

- [ ] **R01** `SKILL.md` is the one required file, named in upper case. Source: SA:12, SA:18, SA:175, SA:195.
- [ ] **R02** The frontmatter is a valid YAML block at the top of the file, with `name` and `description`. Source: SA:22-29, SA:196, CO:26, LINT:443-474.
- [ ] **R03** `name` is lowercase and hyphen-separated, and is the same as the folder name. Source: SA:32, SA:174, LINT:56, LINT:464-470.
- [ ] **R04** `description` starts with what the skill does, in the third person. Source: SA:33, CO:27.
- [ ] **R05** `description` has one or more positive "Use when" trigger conditions ("Use before/after/during" also counts; a negated "Do not use when" does not). Source: SA:33, SA:197, CO:27, LINT:61-70.
- [ ] **R06** `description` says what and when, and does not summarize the workflow steps. Source: SA:33, SA:42.
- [ ] **R07** `description` is 1024 characters or fewer. Source: SA:33, LINT:31.
- [ ] **R08** Top-level keys are only `name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`. Vendor keys go under `metadata` or in an adapter file. Source: SA:34, CO:26, PA:9-10, LINT:45-52.
- [ ] **R09** No unquoted value starts with a YAML indicator (`` ` @ % * , ``, `| >` with text, `- ? &` with a space), and no unquoted value holds `: `. No tab indentation. Source: LINT:280-380.
- [ ] **R10** The published name is a stable identifier: do not rename it without a migration path. Source: SA:36-40.

### Rules: sections

- [ ] **R11** The skill has `## Overview`: one or two sentences on what the skill does and why it matters. Source: SA:51-52, SA:84-85, CO:48, LINT:76.
- [ ] **R12** The skill has `## When to Use`, with positive triggers and "NOT for" exclusions. Source: SA:54-56, SA:87-88, CO:49, LINT:77.
- [ ] **R13** The skill has a process section (Core Process, Workflow, Steps, How It Works or the same purpose): numbered steps or phases. Source: SA:58-61, SA:90-91, SA:202, CO:50.
- [ ] **R14** Each step is specific and actionable, with an exact command where there is one ("Run `npm test`", not "make sure the tests work"). Source: SA:91-94, SA:152, CO:33.
- [ ] **R15** An ASCII flowchart shows the decision points where the process has some. Source: SA:61.
- [ ] **R16** Code examples, templates or configuration appear where they help. Source: SA:60, SA:64-65.
- [ ] **R17** The skill has `## Common Rationalizations`, a two-column table `Rationalization | Reality`. Every step an agent could skip has a row with a factual counter-argument. Source: SA:67-70, SA:96-99, SA:154, CO:51, LINT:78.
- [ ] **R18** The skill has `## Red Flags`: observable signs that the skill is being violated. Source: SA:72-74, SA:101-102, CO:52, LINT:79.
- [ ] **R19** The skill has `## Verification`: a `- [ ]` checklist of exit criteria, each checkable with evidence. Source: SA:76-79, SA:104-105, SA:153, CO:53, LINT:80.
- [ ] **R20** Sections come in the recommended order: Overview, When to Use, process, techniques, Common Rationalizations, Red Flags, Verification. Equivalent headings are allowed. Source: SA:44-80, SA:201-202, CO:55.
- [ ] **R21** A `## The ... Workflow` section that lists numbered stages with `→` has a `### Step N:` section for each stage. Source: LINT:537-548.

### Rules: content and writing

- [ ] **R22** Process over knowledge: steps, not facts. Source: SA:151, CO:60.
- [ ] **R23** Evidence over assumption: every verification item asks for proof. Source: SA:153, CO:34.
- [ ] **R24** Token-conscious and minimal: every section changes agent behavior, or it goes. Source: SA:156, CO:36.
- [ ] **R25** Model-neutral: no step names a model, a model version or one agent's private tool name. Describe the capability. Source: SA:157-168, CO:18.
- [ ] **R26** No over-specified mechanics and no fragmented diagnostics. Source: SA:165-168.
- [ ] **R27** Based on real workflows, not theoretical ideals (battle-tested). Source: CO:35.
- [ ] **R28** Other skills are named by name, in backticks ("Follow the `x` skill"), and their content is not copied. Each named skill exists. Source: SA:180-189, CO:59, LINT:94-105, LINT:563-567.
- [ ] **R29** English only. Source: CO:89.

### Rules: size and supporting files

- [ ] **R30** `SKILL.md` is under 500 lines. Source: SA:132, LINT:37.
- [ ] **R31** A supporting file exists only when reference material is over 100 lines, a script is needed, or a checklist is long. Keep material under 50 lines inline. Source: SA:109-114, CO:61.
- [ ] **R32** No empty folder (`scripts/`, `references/` or another). Source: SA:116, CO:62, LINT:585-625.
- [ ] **R33** Supporting `.md` files are lowercase and hyphen-separated. Source: SA:176, LINT:615-620.
- [ ] **R34** Several related supporting docs go in a `references/` folder in the skill. One doc can stay loose. Source: SA:14-15, SA:178.
- [ ] **R35** Shared material lives in the root `references/`, with a generated copy under `skills/<name>/references/shared/`. Source: SA:118-126, CO:63.
- [ ] **R36** `SKILL.md` links supporting files directly, one level deep, and each is read only when the workflow reaches it. Source: SA:134-136, SA:155.
- [ ] **R37** Prefer a script to inline code where a script does the work. Source: SA:135.
- [ ] **R38** A script: `#!/bin/bash`, `set -e`, status to stderr, JSON to stdout, a cleanup trap, path `skills/<name>/scripts/<script>.sh`. Source: SA:140-147.

### Rules: evals

- [ ] **R39** The skill has an eval case file `evals/cases/<name>.json`. Source: EV:149, EV:189, CO:44.
- [ ] **R40** The case file has at least 3 positive triggers, 2 negative triggers and 1 behavioral eval. Source: EV:189, CO:44.
- [ ] **R41** Positive triggers paraphrase what users say; they do not copy the description. `top_k` is 3 by default, 1 for the signature ask. Source: EV:183-185.
- [ ] **R42** Each negative trigger names the skill that owns it in `owner` where possible. Source: EV:183, CO:44.
- [ ] **R43** Behavioral evals use the skill-creator schema: `id`, `prompt`, `expected_output`, `files[]`, `expectations[]`, plus `kind` (`execution` default, or `dialogue`). Source: EV:182.
- [ ] **R44** An `execution` eval has non-empty `files[]`, backed by `evals/fixtures/<name>/`. `dialogue` is only for a skill whose deliverable is the conversation. Source: EV:182, EV:189.
- [ ] **R45** Expectations are verifiable behaviors, not phrasings. Source: EV:182.
- [ ] **R46** Structural (Tier 1) and trigger (Tier 2) checks pass, with a rank-1 rate of at least 95 % and no description collision at 75 % or more. Source: EV:16-22, EV:193.
- [ ] **R47** A discipline skill has pressure cases (time pressure, sunk cost, authority). Source: EV:54.
- [ ] **R48** When an eval shows a vocabulary gap, fix the description, not the prompt. Source: EV:22, EV:185, EV:193.

### Rules: contributing

- [ ] **R49** Before adding a skill, check that no existing skill covers it; prefer an edit to an existing skill. Source: CO:9-20, AG:89.
- [ ] **R50** When changing a skill, keep the change focused, keep the structure and tone, and check the frontmatter stays valid. Source: CO:65-71.
- [ ] **R51** Repo-scoped files (`AGENTS.md`, `CLAUDE.md`) configure agents in this repository only; do not tell users to copy them. Source: CO:83-85, AG:5.
- [ ] **R52** `AGENTS.md` links to the skill-format rules and does not restate them. Source: AG:93.

<!-- The pattern half (P-items) is added below. -->

## Follow-ups
- None yet.

## Next action
Add the pattern half from the 26 skills, then write the Answer.
