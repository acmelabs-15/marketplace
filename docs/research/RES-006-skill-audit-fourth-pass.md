---
id: RES-006
status: resolved # in-progress | resolved
outcome: answered
kind: research
from: user
date: 2026-12-20
---
# RES-006: Scoped audit of the third-audit fixes

## Question
Do the changes of commit a0ad8a9 fix the 2 fails, the 6 fact mismatches and the 11 rewrites of the third audit (RES-005), and do the changed lines meet the checklist (RES-001), GLOSSARY.md and the exemption of DEC-004?

## Answer
Fail, with 2 fails in the changed lines. Of the previous items, 0 are not fixed: R17, P7.4, the 6 fact mismatches (and the unrecorded Codex output), and the 11 rewrites all have a fix. The two new fails: the rationalization row for rule 4 has no brain exemption, so it tells an agent in brain to move a plugin that DEC-004 says to leave; and Keeping step 5 is one 30-word sentence that mixes a plugin-repository step with a marketplace-entry change. The skill validator passes (27 skills, 0 errors, 0 warnings) and the trigger evals pass (182 checks, rank-1 100 %, 120/120). Not run: the behavioral evals. Not checked: unchanged lines.

## Findings
- The skill validator passes with the changed skill and eval case copied into a clean agent-skills checkout: 27 skills and 5 personas, 0 errors, 0 warnings. Source: `node scripts/validate-skills.js` in /private/tmp/claude-501/s/106785858514/scratchpad/audit4, checked 2026-12-20.
- The eval runner passes with `--min-rank1 95`: 182 checks, 0 errors, trigger rank-1 rate 100 % (120/120). Source: `node scripts/run-evals.js --min-rank1 95` in /private/tmp/claude-501/s/106785858514/scratchpad/audit4, checked 2026-12-20.
- The rationalization row for rule 4 says to move the plugin out of its root folder and does not name brain, while rule 4, Keeping step 5, the Red Flags and the Verification box all exempt brain. Source: plugin/skills/publishing-plugins/SKILL.md:209 against :30, :70, :229, :240 and docs/decisions/DEC-004-brain-exempt-from-rule-4.md, checked 2026-12-20.
- Keeping step 5 has about 30 words in one sentence, names no command, and tells the reader to change the entry's source, which is in the marketplace repository, under the heading line "Do these steps in the plugin repository". Source: plugin/skills/publishing-plugins/SKILL.md:58 and :70, checked 2026-12-20.
- The row for the settings lines says that "no Claude Code agent in the plugin repository gets this skill" without them. A user who turned the marketplace plugin on in the user settings still gets it. Source: plugin/skills/publishing-plugins/SKILL.md:208, checked 2026-12-20.
- The FOUND line of the STOP template names three causes, and the RULE line below it names the rules for two of them (plugin only, `latest` tag). A missing plugin manifest has no rule line (rule 2). Source: plugin/skills/publishing-plugins/SKILL.md:98-99, checked 2026-12-20.
- The new Verification boxes for rule 4 and for the version rule name no command or evidence, where P7.3 asks for one. Source: plugin/skills/publishing-plugins/SKILL.md:240 and :250, docs/research/RES-001-agent-skills-checklist.md:533, checked 2026-12-20.
- The version rule has a paragraph (line 42), a red flag and a box, and no numbered step. Source: plugin/skills/publishing-plugins/SKILL.md:42, :228 and :250, checked 2026-12-20.
- Fact fix for "as todos does": the marketplace repository's own `.claude/settings.json` turns on `marketplace@acmelabs`, so "as the marketplace repository's does" is true. Source: .claude/settings.json:2-5, checked 2026-12-20.
- The Codex output that RES-005 found unrecorded is now recorded: `codex plugin marketplace list` prints `acmelabs` with its root under the Codex home. Source: docs/research/RES-004-marketplace-plugin-installs.md:26, checked 2026-12-20.
- GLOSSARY.md _Avoid_ words: none in the changed lines ("plugin folder" replaces "root has"; "agent" means the AI agent, not a host). Source: GLOSSARY.md and plugin/skills/publishing-plugins/SKILL.md, checked 2026-12-20.
- The five eval cases now give `expected_output` as a noun phrase, and eval 5 asks for the settings lines in the reply. The file is valid and the validator passes. Source: evals/cases/publishing-plugins.json:62, :77, :93, :108 and :122-130, checked 2026-12-20.

## Previous items
| Item | Fixed? | Where |
|---|---|---|
| R17: no row for the settings step or rule 4 | Fixed | SKILL.md:208 (settings), :209 (rule 4; see new fail F1) |
| P7.4: no box for rule 4 or the version rule | Fixed | SKILL.md:240 (rule 4), :250 (version rule) |
| Fact 1: "as todos does" is false | Fixed | SKILL.md:31 "as the marketplace repository's does" |
| Fact 2: DEC-222 did not keep the file for a release | Fixed | SKILL.md:204 "as todos did (todos DEC-068)" |
| Fact 3: brain breaks rule 4 | Fixed | SKILL.md:30 exemption, DEC-004, :70, :229, :240 |
| Fact 4: "doubles" is not true | Fixed | SKILL.md:27 "adds files" |
| Fact 5: "every agent gets this skill" is false for Codex | Fixed | SKILL.md:31 "Codex does not read this file." |
| Fact 6: "plugin whose root has" is an Avoid term | Fixed | SKILL.md:30 "plugin folder that holds" |
| Fact 8: Codex `marketplace list` output not recorded | Fixed | RES-004:26 records it; SKILL.md:262 unchanged |
| Rewrite 1: release in and out of scope | Fixed | SKILL.md:14, :21 |
| Rewrite 2: red flag also flags the version raise | Fixed | SKILL.md:227 |
| Rewrite 3: long sentence, "doubles" | Fixed | SKILL.md:27 |
| Rewrite 4: record IDs without a repository | Fixed | SKILL.md:42, :204 |
| Rewrite 5: "as todos does" and Codex | Fixed | SKILL.md:31 |
| Rewrite 6: "whose root" | Fixed | SKILL.md:30 |
| Rewrite 7: count only the plugin folder's manifests | Fixed | SKILL.md:66, :94 |
| Rewrite 8: `<plugin folder>` mapping | Fixed | SKILL.md:147 |
| Rewrite 9: STOP template names a third cause | Fixed | SKILL.md:98 (RULE line open, see warning W2) |
| Rewrite 10: "turns on" and "enabled" | Fixed | SKILL.md:196, :213 |
| Rewrite 11: `expected_output` as noun phrases | Fixed | publishing-plugins.json:62, :77, :93, :108, :122 |

## Changed lines
| Line | Items checked | Result |
|---|---|---|
| SKILL.md:3 description | R04-R09, P1.1-P1.4, P1.7 | Pass: one line, 3rd person, "Use when", under 1024 characters; validator passes |
| SKILL.md:14, :21 | STE (length, voice), GLOSSARY | Pass: 22 and 19 words, active voice |
| SKILL.md:27 rule 1 | STE, GLOSSARY, fact 4 | Pass |
| SKILL.md:30 rule 4 | STE, GLOSSARY, DEC-004, fact 3 and 6 | Pass: sentences of 18 words; brain exemption stated |
| SKILL.md:31 rule 5 | STE, fact 1 and 5 | Pass; checked against .claude/settings.json |
| SKILL.md:42 | GLOSSARY, rewrite 4 | Pass |
| SKILL.md:66 | R14, STE | Pass |
| SKILL.md:69-70 steps 4-5 | R14, P4.5, STE | F2 on line 70: 30 words, no command, mixes two repositories; line 69 pass |
| SKILL.md:71 step 6 | R14 | Pass: renumbered only |
| SKILL.md:94, :98 | R14, P4.7 | Pass; warning W2 (RULE line) |
| SKILL.md:147 | R14, STE | Pass |
| SKILL.md:196 | GLOSSARY, STE | Pass |
| SKILL.md:204-207 rationalizations | R17, P5.3, P5.4, fact 2 | Pass |
| SKILL.md:208 row (settings) | R17, P5.3, P5.4 | Pass; warning W1 (overclaim) |
| SKILL.md:209 row (rule 4) | R17, P5.4, DEC-004 | F1: no brain exemption; contradicts DEC-004 and the rest of the skill |
| SKILL.md:205, :213 rows | R17, P5.2 | Pass; the table has 11 rows (limit 11) |
| SKILL.md:227-229 red flags | P6.1, P6.2 | Pass: 13 bullets, symptoms, no terminal period |
| SKILL.md:240, :250 boxes | R19, R23, P7.3, P7.4 | Pass on P7.4; warning W3 (no evidence named) |
| evals/cases/publishing-plugins.json cases 1-5 | R40-R52 not read; validator, noun phrases, fixture match | Pass: file valid, validator passes; prompt of case 5 asks for lines in the reply |

## Follow-ups
- Should the rule 4 row name brain (F1), and should step 5 of Keeping move to the Adding or Changing sections, because it changes an entry in the marketplace repository (F2)?
- Should the version rule of the marketplace plugin get a numbered step, so that every gate has a step and a box (P7.4)?
- Should Step 2 count manifests only after Step 3 names the plugin folder, and should the STOP template get a RULE line for a missing manifest?

## Resolution

The main session fixed both fails and the warnings, and checked only those lines (Peter asked for scoped audits, not a fifth full one):

| Item | Fix | Check |
|---|---|---|
| F1 | The rule 4 rationalization row ends with "Brain is exempt (marketplace DEC-004)." | The row, rule 4, Keeping step 5, the red flag and the Verification box all name the exemption |
| F2 | Keeping step 5 is now a check with a command, and short sentences that say the source change is in the marketplace repository | The command prints nothing for `todos/plugin` and for `plugin/` here, and prints `bun.lock` and `package.json` for brain |
| W1 | The settings row says an agent gets the skill only if its user turned the plugin on | Matches rule 5 and README |
| W2 | The STOP template's RULE line names the plugin manifest | Matches the three FOUND causes |
| W3 | Both new Verification boxes name their evidence: the Keeping step 5 command, and `git diff main` of both manifests | — |
| Version step | Adding Step 4 says to raise `version` in both manifests for a change to the marketplace plugin | — |

Tiers 1 and 2 pass after the fixes: 0 errors, rank-1 100 % (120/120). Eval 5, which covers Keeping, ran again.

## Next action
None.
