---
id: RES-002
status: resolved # in-progress | resolved
kind: research
from: user
date: 2026-12-20
outcome: answered
---
# RES-002: Skill audit, first pass

## Question
Does the skill adding-and-retiring-plugins meet each item of the RES-001 checklist? The audit covers commit `401ce4e`: `SKILL.md` (S), `evals/cases/adding-and-retiring-plugins.json` (C) and `evals/fixtures/adding-and-retiring-plugins/` (F).

## Answer
The skill passes every rule but six, and it misses nine patterns. The fails are in the shape of the text (an Overview of three sentences, no flowchart, rationalizations without a corrective action, one Verification list for two completion moments) and in the evals (no pressure case, no near-miss negative). One sentence in Step 3 has no record behind it. Each fail and its fix is under **Fails**; the second pass is RES-003.

## Findings
- The skill was audited against the 52 rules and 83 patterns of RES-001. Source: `docs/research/RES-001-agent-skills-checklist.md`, checked 2026-12-20.
- The structural and trigger tiers of agent-skills pass on the audited files: 0 errors, rank-1 rate 100 %. Source: `node scripts/validate-skills.js` and `node scripts/run-evals.js --min-rank1 95` in agent-skills at 6d9652ef, checked 2026-12-20.
- Both behavioral evals meet 4 of 4 expectations with claude-opus-5-5 before the fixes. Source: `node scripts/run-evals.js --behavioral adding-and-retiring-plugins --model claude-opus-5-5` (Claude Code 2.1.345), checked 2026-12-20.

## Results

Line numbers are in S unless the file is named. N/A gives the reason.

### Rules

| Item | Result | Where, or why N/A |
|---|---|---|
| R01 | pass | S is `SKILL.md` |
| R02 | pass | S:1-4 |
| R03 | pass | S:2 equals the folder name |
| R04 | pass | S:3 "Adds a plugin …" |
| R05 | pass | S:3 "Use when you change …" |
| R06 | pass | S:3 names situations, no steps |
| R07 | pass | S:3 is 318 characters |
| R08 | pass | S:1-4 has `name` and `description` only |
| R09 | pass | S:3 is a double-quoted scalar |
| R10 | N/A | a new skill; no published name to keep |
| R11 | **fail** | S:10 is three sentences; SA:52 asks for one or two |
| R12 | pass | S:14-20, with **NOT for** |
| R13 | pass | S:33-115 |
| R14 | pass | S:39-43, S:73-85, S:93-106 give exact commands |
| R15 | **fail** | S:33-115 has three branches (add, try, retire) and a stop gate (S:45), but no flowchart |
| R16 | pass | S:49-52, S:60-63, S:102 |
| R17 | **fail** | S:119-127 has no row for Step 5 (validate and install) or for the Codex reinstall (S:108) |
| R18 | pass | S:131-138 |
| R19 | pass | S:142-148 |
| R20 | pass | Overview, When to Use, rules, process, rationalizations, red flags, verification |
| R21 | N/A | no `## The … Workflow` section |
| R22 | pass | S:22-31 is reference that the steps check against; Peter asked for the rules in the skill |
| R23 | pass | S:142-148, each with a command or a file state |
| R24 | pass | each section steers a step or a check |
| R25 | pass | hosts are the subject of the skill, not a workaround |
| R26 | pass | S:39-43 is one check per fact |
| R27 | pass | every step comes from a commit of this repository or a brain or todos record |
| R28 | N/A | the skill names no other skill |
| R29 | pass | English |
| R30 | pass | S is 148 lines |
| R31 | pass | no supporting file; all material is under 50 lines per topic |
| R32 | pass | no empty folder |
| R33 | N/A | no supporting `.md` file |
| R34 | N/A | no supporting file |
| R35 | N/A | no shared material |
| R36 | N/A | no supporting file |
| R37 | pass | the commands are one-liners; a script adds nothing |
| R38 | N/A | no script |
| R39 | pass | C exists (DEC-001 for where it runs) |
| R40 | pass | C has 5 positive, 3 negative, 2 behavioral |
| R41 | pass | C:6-24, paraphrased; `top_k: 1` on the signature ask |
| R42 | pass | C:27-38, each with `owner` |
| R43 | pass | C:41-70 |
| R44 | pass | C:46, C:60 name F |
| R45 | pass | C:48-53, C:62-67 |
| R46 | pass | see Findings |
| R47 | **fail** | S:45 is a gate (stop when the plugin repository has its own marketplace file) with no pressure case in C |
| R48 | N/A | no vocabulary gap found |
| R49 | pass | no agent-skills or brain skill covers a plugin registry |
| R50 | N/A | a new skill |
| R51 | N/A | the repository has no `AGENTS.md` or `CLAUDE.md` |
| R52 | N/A | no `AGENTS.md` |

### Patterns

| Item | Result | Where, or why N/A |
|---|---|---|
| P1.1 | pass | S:1-4 |
| P1.2 | pass | S:3, one line |
| P1.3 | pass | S:3 "Adds" |
| P1.4 | pass | S:3 |
| P1.5 | pass | S:3 "even for a one-line edit": the edit that looks too small |
| P1.6 | N/A | 21 of 26 skills name situations, not phrasings; users of this skill name the files |
| P1.7 | pass | 318 characters |
| P1.8 | N/A | optional |
| P2.1 | pass | S:6 |
| P2.2 | pass | S:8, S:12 |
| P2.3 | pass | S:22-115 |
| P2.4 | pass | S:117-148 |
| P2.5 | N/A | no See Also |
| P2.6 | N/A | works in any context |
| P3.1 | **fail** | S:10 opens with context, not the rule |
| P3.2 | pass | S:10 ends on the effect of a wrong entry |
| P3.3 | pass | S:14-18, five fragments |
| P3.4 | pass | S:20 "**NOT for:**", a form that observability-and-instrumentation also uses |
| P3.5 | pass | S:20 gives the reason |
| P3.6 | N/A | the exclusion belongs to the plugin repository, not to a skill |
| P3.7 | N/A | no fuzzy trigger term |
| P4.1 | pass | S:35-71 |
| P4.2 | pass | S:35, S:47, S:56, S:67, S:71 |
| P4.3 | **fail** | no overview pipeline before the steps |
| P4.4 | **fail** | the branch choice and the S:45 gate are prose only |
| P4.5 | pass | S:54, S:65 |
| P4.6 | pass | `bash` fences |
| P4.7 | N/A | the skill gives no fill-in output |
| P4.8 | pass | S:51-52, S:102 |
| P4.9 | pass | S:45 "stop" |
| P5.1 | pass | S:119 |
| P5.2 | pass | 7 rows |
| P5.3 | pass | S:121-127, quoted thoughts |
| P5.4 | **fail** | S:121-127, Reality cells end on the cost, not on what to do |
| P5.5 | **fail** | no row for pressure to list now and fix the repository later |
| P6.1 | pass | 8 items |
| P6.2 | **fail** | S:131-138 end with a period |
| P6.3 | pass | S:133-134 give examples |
| P6.4 | pass | bare list |
| P7.1 | **fail** | S:140 has no lead-in |
| P7.2 | pass | 7 items |
| P7.3 | pass | S:142, S:146 name the command |
| P7.4 | pass | each gate (S:45, S:74-75, S:112-114) has a box |
| P7.5 | **fail** | adding and retiring are two completion moments in one list |
| P8.1 | pass | 148 lines; under the 130-400 band is fine for a narrow skill (accessibility-engineering is 133) |
| P8.2 | pass | H2, H3 |
| P8.3 | pass | no hard wrap |
| P8.4 | pass | three tables |
| P8.5 | pass | S:26-29 |
| P8.6 | N/A | no bad/good pair needed |
| P8.7 | pass | `bash` on commands |
| P8.8 | pass | no emoji |
| P8.9 | pass | no blockquote |
| P9.1 | pass | second person, imperative |
| P9.2 | pass | short sentences |
| P9.3 | pass | S:54, S:113 |
| P9.4 | pass | names exact files and keys |
| P9.5 | pass | no hedge |
| P9.6 | pass | no all-caps rule words besides **NOT for** |
| P9.7 | N/A | the skill reads no outside content as instructions |
| P10.1-P10.8 | N/A | no supporting file or script |
| P10.9 | N/A | the stack is fixed: git, the two host CLIs, jq |
| P11.1-P11.5 | N/A | no cross-skill reference |
| P12.1 | pass | C:2-3 |
| P12.2 | pass | 5 positives |
| P12.3 | pass | C:7 |
| P12.4 | **fail** | C:27-38, no near-miss negative that shares the skill's words |
| P12.5 | pass | C:41-70 |
| P12.6 | pass | `execution` |
| P12.7 | **fail** | same as R47 |
| P12.8 | pass | C:48-53 |
| P12.9 | pass | F is `evals/fixtures/adding-and-retiring-plugins/` |

### Not from the checklist

- S:65 "If the plugin's name is in `renames`, remove it from there." No commit or record covers a retired name that comes back. Peter chose to remove the sentence (2026-12-20).

## Fails

| Item | Fix |
|---|---|
| R11, P3.1 | Overview in two sentences that open with the rule |
| R15, P4.3, P4.4 | A tree at the top of the process: which branch, and the stop gate |
| R17 | Rows for "the JSON looks right" (skip Step 5) and "the Claude Code try is enough" (skip Codex) |
| P5.4 | Each Reality cell ends on the action |
| P5.5 | A row for "list it now, clean the repository later" |
| P6.2 | Red flags with no final period |
| P7.1, P7.5 | Verification in two groups, "After adding a plugin:" and "After retiring a plugin:" |
| R47, P12.7 | Eval 3: the add case with pressure to list now |
| P12.4 | A near-miss negative: a version bump for a plugin release |

## Follow-ups
- Tier 2 is lexical. Three near-miss negatives that share the word "plugin" or "retire" ranked this skill first: "Bump the plugin version to 0.16.0 and tag the release", "Deprecate the old plugin API and migrate the code that still calls it" and "Retire the old checkout flow and move its users to the new one". A description without those words would lose the positive triggers, so the case file keeps the near miss "Cut a release branch from main and tag it", which passes. A live check with `claude plugin eval` would show whether the host's router also fires on them.

## Next action
None.
