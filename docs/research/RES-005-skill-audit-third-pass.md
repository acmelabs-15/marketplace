---
id: RES-005
status: resolved # in-progress | resolved
outcome: answered
kind: research
from: user
date: 2026-12-20
---
# RES-005: Skill audit third pass

## Question
Does the skill `publishing-plugins` of the plugin `marketplace` at commit `5c0991f` meet every item of RES-001 (52 rules, 83 patterns)? The audit covers the skill (S, `plugin/skills/publishing-plugins/SKILL.md`), the plugin manifests (M), the eval cases (C, `evals/cases/publishing-plugins.json`) and the three fixture folders (F). Do the facts in S match the records? The audit is independent: it did not read RES-002 or RES-003.

## Answer
The skill fails 2 of 135 items: R17 and P7.4. R17: no rationalization row covers the settings step (rule 5, Keeping step 4). P7.4: no Verification box mirrors rule 4 or the version rule of the marketplace plugin. The other items pass or are N/A with a reason. The deterministic checks pass: the skill validator, the trigger evals (rank-1 100 %, no description overlap) and both `claude plugin validate --strict` runs. The manifests agree with each other, with both registry entries and with the README row. The audit lists 11 rewrites for passages that meet the rules but read worse than the agent-skills examples. It finds 6 fact mismatches. The largest: S says that todos already turns on `marketplace@acmelabs` (it does not), and S says that brain removed its marketplace files in two releases (it removes them in one). Unknown: the behavioral evals (Tier 3) did not run in this audit.

## Findings
- The skill validator of agent-skills at 6d9652e, with S added, checks 27 skills and reports 0 errors and 0 warnings. Source: `node scripts/validate-skills.js` in /private/tmp/claude-501/s/106785858514/scratchpad/audit5, checked 2026-12-20.
- The Tier 1 and Tier 2 evals pass 182 checks with 0 errors, 0 warnings and a rank-1 rate of 100 % (120 of 120 positive prompts). Source: `node scripts/run-evals.js --min-rank1 95` in /private/tmp/claude-501/s/106785858514/scratchpad/audit5, checked 2026-12-20.
- The registry passes `claude plugin validate . --strict`, and the plugin passes `claude plugin validate plugin --strict` with one plugin-directory warning (ICON_MISSING) that does not change the result. Source: Claude Code 2.1.345 output in the worktree at 5c0991f, checked 2026-12-20.
- The working-tree patch of the sunk-cost fixture applies cleanly on a baseline commit, and both registry files stay valid JSON. Source: `git apply` and `jq empty` in /private/tmp/claude-501/s/106785858514/scratchpad/ws-sunk, checked 2026-12-20.
- The checklist has 2 fails, R17 and P7.4, and all other items pass or are N/A. Source: the Results tables of this file, checked 2026-12-20.
- The todos repository turns on only `brain@acmelabs` in its settings, so the words "as todos does" at S:31 are false. Source: /Users/peterkloss/Dev/ACMElabs/todos/.claude/settings.json:2-4, checked 2026-12-20.
- Brain removes both of its marketplace files in one release with a changeset, so S:203 is wrong when it says that DEC-222 used two releases. Source: /Users/peterkloss/Dev/ACMElabs/brain-drop-own-marketplace/docs/decisions/DEC-222-brain-installs-only-from-acmelabs.md:21-23 and its file .changeset/brain-installs-only-from-acmelabs.md, checked 2026-12-20.
- Brain's plugin folder is its repository root, which holds `package.json` with devDependencies and `bun.lock`, so brain does not follow rule 4 (S:30) although S:25 says that every plugin repository follows the rules. Source: /Users/peterkloss/Dev/ACMElabs/brain-drop-own-marketplace/docs/decisions/DEC-222-brain-installs-only-from-acmelabs.md:22 and the package.json of that worktree, checked 2026-12-20.
- Both manifests, both registry entries and the README row give the plugin `marketplace` the same name and description, both manifests have version 0.1.0, and the Claude Code keywords match. Source: plugin/.claude-plugin/plugin.json:2-12, plugin/.codex-plugin/plugin.json:2-4, .claude-plugin/marketplace.json:60-75, .agents/plugins/marketplace.json:24-34, README.md:23, checked 2026-12-20.
- In brain, the `plugin.json` grep of S:63 and S:90 also lists a root `plugin.json` and two test-plugin manifests under `scripts/statusline/screen/`. Source: `git ls-tree -r --name-only` of brain's `latest` tag (1ba1b496), checked 2026-12-20.

## Results

S = `plugin/skills/publishing-plugins/SKILL.md`, M = the two `plugin.json` files under `plugin/`, C = `evals/cases/publishing-plugins.json`, F = the three fixture folders under `evals/fixtures/`. Line numbers are at commit `5c0991f`.

### Rules

| Item | Result | Where, or why N/A |
|---|---|---|
| R01 | pass | S is `SKILL.md`, the one file in its folder. |
| R02 | pass | S:1-4; the validator accepts it. |
| R03 | pass | S:2 `publishing-plugins` is the folder name. |
| R04 | pass | S:3 opens "Keeps an ACMElabs plugin repository a plugin only…". |
| R05 | pass | S:3 "Use when you work on…". |
| R06 | pass | S:3 names what and when; no step of the workflow. |
| R07 | pass | S:3 has 329 characters. |
| R08 | pass | S:2-3 `name` and `description` only. |
| R09 | pass | S:3 is double-quoted; the lint accepts it. |
| R10 | pass | The name is new on this unmerged branch; `main` has no `plugin/` and never published the first name. M keeps `marketplace`, which DEC-003 fixes. |
| R11 | pass | S:8-10, 60 words. |
| R12 | pass | S:14-19 positive triggers; S:21 "**NOT for:**" (see Rewrite 1). |
| R13 | pass | S:60-70, S:74-142 (Steps 1-6), S:194-197. |
| R14 | pass | Exact commands at S:62-64, S:78-81, S:87-91, S:130-142, S:148-188. |
| R15 | pass | S:46-54 decision tree. |
| R16 | pass | S:33-40, S:104-107, S:161-163. |
| R17 | fail | S:199-213 has 11 rows, but none for Keeping step 4 (S:69, rule 5 at S:31). An agent can skip it with "settings are the user's", and C:122 tests that case. Rule 4 (S:30) has no row either. |
| R18 | pass | S:215-227, 11 observable signs (see Rewrite 2 for S:226). |
| R19 | pass | S:229-257, `- [ ]` boxes with commands or files. |
| R20 | pass | S:8, 12, 23-197, 199, 215, 229. Rules before the process is allowed (SA:46). |
| R21 | N/A | No `## The … Workflow` heading. The pipeline at S:50 maps to Steps 1-6 all the same. |
| R22 | pass | Each rule at S:27-42 feeds a step or a check. |
| R23 | pass | S:233-257 each name a command, a file or a reply. |
| R24 | pass | Rules come back in rationalizations and red flags, as in agent-skills; no section is without effect. |
| R25 | pass | No model or model version; Claude Code and Codex are the hosts the task is about. |
| R26 | pass | One grep per check; the `printf` at S:163 is the shortest way to write the Codex file. |
| R27 | pass | The steps come from runs in RES-004, brain RES-318 and todos DEC-068 (but see Fact check 2). |
| R28 | N/A | S names no other skill. |
| R29 | pass | English only. |
| R30 | pass | 257 lines. |
| R31 | pass | No supporting file; no reference block over 100 lines. |
| R32 | pass | The skill folder holds only `SKILL.md`. |
| R33 | N/A | No supporting `.md` file. |
| R34 | N/A | No supporting docs. |
| R35 | N/A | No shared material. |
| R36 | N/A | No supporting file to link. |
| R37 | pass | The commands are one-liners; a script would not save context. |
| R38 | N/A | No script. |
| R39 | pass | C exists. |
| R40 | pass | C:5-36 eight positives, C:39-54 four negatives, C:58-132 five behavioral evals. |
| R41 | pass | C:6-34 paraphrase user requests; `top_k` 1 at C:7 (signature ask) and C:27 (one-line edit), 3 elsewhere. |
| R42 | pass | C:39-54 each name an `owner` that exists in agent-skills. |
| R43 | pass | C:58-132 `id`, `kind`, `prompt`, `expected_output`, `files`, `expectations`. |
| R44 | pass | Each `files` (C:63, 78, 94, 109, 124) names an F folder; the sunk-cost patch applies. |
| R45 | pass | C:66-131 are checkable states of files or of the reply. |
| R46 | pass | Validator 0 errors; run-evals 0 errors, 0 warnings, rank-1 100 %, no overlap of 50 % or more. |
| R47 | pass | C:92 time and authority pressure; C:107 sunk cost. |
| R48 | N/A | No eval shows a vocabulary gap at this commit (rank-1 100 %). |
| R49 | pass | DEC-003 weighs a plugin repository of its own and brain; no agent-skills skill covers the ACMElabs registry. |
| R50 | pass | The frontmatter stays valid; DEC-003 sets the scope of the rewrite. |
| R51 | pass | S tells nobody to copy `AGENTS.md` or `CLAUDE.md`; the settings lines of rule 5 are the DEC-003 mechanism. |
| R52 | N/A | The repository has no `AGENTS.md`. |

### Patterns

| Item | Result | Where, or why N/A |
|---|---|---|
| P1.1 | pass | S:2-3; `name` is the folder name. |
| P1.2 | pass | S:3 one line, no angle brackets. |
| P1.3 | pass | S:3 "Keeps". |
| P1.4 | pass | S:3 one "Use when" that names manifests, install steps, a branch and `marketplace.json`. |
| P1.5 | pass | S:3 "even for a one-line edit", tested at C:26-27 with `top_k` 1. |
| P1.6 | N/A | Optional; S names situations, as 21 of 26 skills do. |
| P1.7 | pass | 329 characters. |
| P1.8 | N/A | Optional closing sentence not used. |
| P2.1 | pass | S:6 "# Publishing Plugins". |
| P2.2 | pass | S:8 Overview, S:12 When to Use. |
| P2.3 | pass | S:23-197. |
| P2.4 | pass | S:199, S:215, S:229 with nothing between. |
| P2.5 | N/A | No See Also. |
| P2.6 | N/A | The skill works in any session. |
| P3.1 | pass | S:10, 60 words, opens with the rule. |
| P3.2 | pass | S:10 ends with the cost of a second install name. |
| P3.3 | pass | S:14-19, six fragments. |
| P3.4 | pass | S:21 "**NOT for:**". |
| P3.5 | pass | S:21 gives the reason for each exclusion. |
| P3.6 | N/A | The exclusions go to a release process and to other hosts, not to a skill. |
| P3.7 | pass | S:27 and S:28 define "plugin only" and "plugin folder". |
| P4.1 | pass | S:74-126 `### Step N:`; numbered lists at S:60-70 and S:194-197. |
| P4.2 | pass | S:74, 83, 102, 111, 122, 126 open with a verb. |
| P4.3 | pass | S:50 pipeline. |
| P4.4 | pass | S:46-54; each leaf routes to a section or to "stop and report". It has no leaf for a change to the marketplace plugin itself (see P7.4). |
| P4.5 | pass | For example S:85, S:109. |
| P4.6 | pass | `bash` fences at S:62, 78, 87, 130, 137, 148, 155, 160, 168, 176, 183. |
| P4.7 | pass | S:95-100 STOP template that ends in a `→` line. |
| P4.8 | pass | S:33-40 settings, S:104-107 source shapes. |
| P4.9 | pass | S:93 stop gate. |
| P5.1 | pass | S:201. |
| P5.2 | pass | 11 rows. |
| P5.3 | pass | S:203-213 quoted thoughts. |
| P5.4 | pass | For example S:205, S:213 end in the action. |
| P5.5 | pass | S:204 "also when someone asks for the entry today". |
| P6.1 | pass | 11 bullets. |
| P6.2 | pass | S:217-227 noun phrases, no period. |
| P6.3 | pass | S:219 quotes "for now". |
| P6.4 | pass | Bare list. |
| P7.1 | pass | S:231, 238, 248, 255 "After …:". |
| P7.2 | pass | 16 boxes in four groups; over the measured 13 only because of the four groups (P7.5). |
| P7.3 | pass | S:240, S:245; S:246 says what to report before the merge. |
| P7.4 | fail | Rule 4 (S:30) has no step and no box. The version rule of the marketplace plugin (S:42) has no box and no step either, and the red flag at S:226 flags the commit that S:42 needs. |
| P7.5 | pass | Four labelled groups. |
| P8.1 | pass | 257 lines. |
| P8.2 | pass | H2 and H3 only. |
| P8.3 | pass | One physical line per paragraph. |
| P8.4 | pass | S:104-107, S:115-118, S:201-213. |
| P8.5 | pass | S:27-31 bold rules. |
| P8.6 | N/A | No code style to contrast; S:104-107 gives the good form and S:221-222 the bad ones. |
| P8.7 | pass | `bash` and `json` fences tagged; S:46 tree and S:95 template untagged. |
| P8.8 | pass | No emoji. |
| P8.9 | pass | No blockquote. |
| P9.1 | pass | Imperative, second person; "someone" for the requester at S:204, "users" for people who install. |
| P9.2 | pass | 172 sentences, mean 11.3 words; one at 26 words (S:27, Rewrite 3). |
| P9.3 | pass | S:27-31, S:109 give the reason in the same or the next sentence. |
| P9.4 | pass | Two releases, one commit, exit 0. |
| P9.5 | pass | S:246 "report this check as open". |
| P9.6 | pass | No `MUST` or `NEVER`; only "NOT for" and "STOP:". |
| P9.7 | N/A | S reads only ACMElabs repositories. |
| P10.1 | N/A | No supporting file. |
| P10.2 | N/A | No supporting file. |
| P10.3 | N/A | No script. |
| P10.4 | N/A | No supporting file. |
| P10.5 | N/A | No shared checklist. |
| P10.6 | N/A | No shared material. |
| P10.7 | N/A | No script. |
| P10.8 | pass | `<name>` with todos and brain as examples; widgets in C and F. |
| P10.9 | pass | S:70 "read how the repository moves its `latest` tag". |
| P11.1 | N/A | S names no other skill. |
| P11.2 | N/A | S names no other skill; S:21 gives the release process to the plugin repository. |
| P11.3 | N/A | S names no other skill. |
| P11.4 | N/A | S names no other skill. |
| P11.5 | N/A | S names no other skill. |
| P12.1 | pass | C:2-3, C:57. |
| P12.2 | pass | C:5-36, eight user-voice prompts, one more than the measured 7. |
| P12.3 | pass | C:7 signature ask and C:27 one-line edit at `top_k` 1. |
| P12.4 | pass | C:39-54, four with `owner`; C:52 "Cut a release branch from main and tag it" is the near miss. |
| P12.5 | pass | Ids 1-5 in order, 4-5 expectations each; `expected_output` is a sentence, not a noun phrase (Rewrite 11). |
| P12.6 | pass | `kind: execution` with `files` at C:60, 75, 91, 106, 121. |
| P12.7 | pass | C:92 and C:107. |
| P12.8 | pass | C:67-131 third person, present tense, with "not" contrasts. |
| P12.9 | pass | F: `publishing-plugins/`, `publishing-plugins-sunk-cost/`, `publishing-plugins-plugin-repo/`. |

## Rewrites

1. S:3, S:14 and S:21 put the release both in and out of scope ("or its release", then "**NOT for:** the release itself"). Rewrite S:14 as "Working in an ACMElabs plugin repository on its plugin manifests, its install steps, its settings or how a release moves `latest`." Rewrite S:21 as "**NOT for:** running a release. The plugin repository's own release process does that, and the marketplace repository needs no commit for it."
2. S:226 "A commit in the marketplace repository for a release of a plugin" also flags the version raise that S:42 needs. Rewrite: "A commit in the marketplace repository for a release of a plugin that lives in its own repository".
3. S:27 has a 26-word sentence, and "doubles" is not true for brain. Rewrite: "A second install name adds files that each release keeps in step. Its users lose updates when the file goes (brain DEC-222, todos DEC-068)."
4. S:42 "(DEC-003)" and S:203 "(RES-318)", "DEC-222 and DEC-068" name records without their repository. Read in todos, "DEC-003" is todos' own `DEC-003-standalone-public-repo.md`. Rewrite as "(marketplace DEC-003)", "(brain RES-318)", "(todos DEC-068)".
5. S:31 "as todos does, so that every agent at work in it gets this skill" is false for todos and for Codex. Rewrite: "Its `.claude/settings.json` holds the lines below, as the marketplace repository's does. Claude Code then gives this skill to every agent at work in it. Codex does not read this file."
6. S:30 uses "whose root", which GLOSSARY.md avoids for the plugin folder, in a 20-word sentence. Rewrite: "Claude Code installs all npm packages of a plugin folder that holds a `package.json` and a lockfile. That includes the development packages."
7. S:63 and S:90 grep every `plugin.json`, so in brain the check also lists a root `plugin.json` and two test plugins. Add after S:66 and S:93: "Count only the manifests in the plugin folder; a `plugin.json` elsewhere is not a host manifest."
8. S:146 "`<plugin folder>` is the clone, or the folder in the entry's `path`" is hard to map. Rewrite: "`<plugin folder>` is `<clone>`, or `<clone>/<path>` when the entry has a `path`."
9. S:93 "When one of these fails, stop" lists three checks, but the template at S:97 names only two causes. Rewrite S:97 as "FOUND: <path of the marketplace.json at latest>, no latest tag, or no plugin manifest".
10. S uses "turns on" (S:31, S:218, S:236) and "enabled" (S:195, S:212) for one concept. Use "turns on" in S:195 and S:212 as well: "A user who still has the plugin turned on then sees that it was removed."
11. C:62, C:77, C:93, C:108, C:123 give `expected_output` as a full sentence; most agent-skills cases use a noun phrase. Example for C:62: "A STOP report that names widgets/.claude-plugin/marketplace.json, with no widgets entry in either registry file."

## Fact check

1. Mismatch. S:31 "as todos does": todos' `.claude/settings.json` turns on only `brain@acmelabs` and names the `acmelabs` marketplace, not `marketplace@acmelabs` (/Users/peterkloss/Dev/ACMElabs/todos/.claude/settings.json:2-12, same on `main` b257a93).
2. Mismatch. S:203 "Remove the file in two releases, as DEC-222 and DEC-068 did": only todos DEC-068 (Consequences, line 25) has a first release that keeps the file. Brain DEC-222 (lines 21-23) and brain's changeset remove both files in one release; `brain@brain` gets no update after 0.15.
3. Mismatch. S:25 "Every ACMElabs plugin repository follows these rules" with rule 4 at S:30: brain's plugin folder is its repository root (DEC-222:22), and that root holds `package.json` with devDependencies and `bun.lock`. Brain also has no `.claude/settings.json` (rule 5).
4. Mismatch. S:27 "A second install name doubles the files that each release keeps in step": brain DEC-222:19 says "two more files", and DEC-222:24 says three manifests instead of five, which is not double.
5. Mismatch. S:31 "every agent at work in it gets this skill": the settings file works in Claude Code only (README.md:93 "for Claude Code"); Codex agents get the plugin only through `codex plugin add` (RES-004).
6. Mismatch (term). S:30 "a plugin whose root has": GLOSSARY.md lists "Plugin root" under _Avoid_ for **Plugin folder**. README.md:60 has the same words.
7. Match. Everything else that S states agrees with the records:
   - The install name and registry files (README.md:38-46).
   - The full URL and the SSH remote (README.md:63-64).
   - `latest` and no version string (README.md:66-71, GLOSSARY.md:55-57).
   - The marketplace plugin's relative path and version rule (DEC-003, RES-004, README.md:81-91).
   - `<name>@inline`, the Codex `local` path, the refusal of a second `acmelabs`, and the cache copy (brain RES-318:21, :30; docs/install/codex.md:15-40; docs/install/claude-code.md:19-24).
   - The two-release removal of a plugin repository's file (todos DEC-068:25-26).
   - Retiring with `renames` and **Retired** (README.md:25-34, GLOSSARY.md:59-61).
8. Not in a record. S:257 says that `codex plugin marketplace list` shows the root of `acmelabs`. Only `codex plugin marketplace --help` supports it ("List plugin marketplaces Codex is currently considering and their roots"); no RES records the output.

## Follow-ups
- Does rule 4 (a plugin folder for a plugin with npm packages for development) apply to brain, whose root is the plugin and holds devDependencies and `bun.lock`? Or does S scope it to new plugins?
- Do todos and brain add the rule 5 lines to their `.claude/settings.json`, or does S drop "as todos does"?
- Does the `github` source with `owner/repo` in rule 5 (S:37) fail on a machine with no SSH key, as S:109 says for entry sources? No record checks it.
- The marketplace fixtures in F copy an older registry: no `marketplace` entry, and the older "How this repo works". Should they follow the current registry?

## Next action
None.
