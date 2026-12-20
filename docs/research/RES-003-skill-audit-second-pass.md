---
id: RES-003
status: resolved # in-progress | resolved
kind: research
from: user # a row (IDEA-NNN#NN, SPEC-NNN#NN), an idea or spec (IDEA-NNN, SPEC-NNN), or user
date: 2026-12-20
outcome: answered
---
# RES-003: Skill audit second pass

## Question
Does the skill `adding-and-retiring-plugins` meet every item of the RES-001 checklist (52 rules, 83 patterns)? The files are the skill (S), its eval case file (C) and its fixture (F), at commit `b1d2206`. This is an independent audit, made without RES-002. Which passages meet the rules but read worse than the agent-skills skills? Do the facts in the skill match the records and `GLOSSARY.md`?

## Answer
Fail: 8 items fail, 2 rules and 6 patterns. Every other item passes or is N/A for a stated reason.

- Rule fails: R14 (Step "Trying a Branch" gives no command to add the plugin again or to put the GitHub marketplace back) and R17 (no rationalization row for the post-merge install or for the Retired paragraph).
- Pattern fails: P4.3 (no pipeline of the five Adding steps), P4.7 (no report template for the Step 1 stop), P7.3 (the post-merge install check does not say what to report when it cannot run), P7.4 (three gates have no Verification box), P9.3 (two rules and the field order have no reason), P12.3 (no `top_k: 1` positive for the one-line edit that the description names).
- Tiers 1 and 2 pass at agent-skills `6d9652ef` (DEC-001): 0 errors, 0 warnings, rank-1 rate 100 % (117 of 117), no description collision. Tier 3 did not run: it spends tokens, and DEC-001 leaves it to a person.
- 12 passages meet the rules but read worse than the agent-skills skills or break ASD-STE100 (see Rewrites).
- 3 facts do not match the records: the Overview says every plugin installs only as `<name>@acmelabs` (Gemini CLI and Antigravity CLI do not), the todos move puts the move commands in the entry (DEC-068 puts them in the release notes), and three lines say a host "lists" a plugin (the glossary says a registry file does). The skill uses none of the glossary _Avoid_ words.

Unknown: how the skill does in Tier 3. Whether `extraKnownMarketplaces` with `"source": "github"` in `.claude/settings.json` resolves to SSH, as the skill says shorthand does for an entry, is outside this audit (see Follow-ups).

## Findings
- The skill has 170 lines, a 318-character description and only the keys `name` and `description`. Source: .agents/skills/adding-and-retiring-plugins/SKILL.md:1-4, checked 2026-12-20.
- `validate-skills.js` at agent-skills 6d9652ef reports 0 errors and 0 warnings for the skill. Source: node scripts/validate-skills.js in a scratch copy of agent-skills 6d9652ef with S, C and F copied in, checked 2026-12-20.
- `run-evals.js --min-rank1 95` reports a rank-1 rate of 100 % (117 of 117 positive prompts) and no collision warning or error. Source: node scripts/run-evals.js --min-rank1 95 in the same scratch copy, checked 2026-12-20.
- `claude plugin validate . --strict` passes on this repository's registry file. Source: Claude Code CLI output in this worktree, checked 2026-12-20.
- `claude plugin marketplace update [name]` exists, as Step 5 uses it. Source: claude plugin marketplace --help, checked 2026-12-20.
- The case file has 5 positive triggers, 4 negative triggers with owners and 3 execution evals, one of them a pressure case. Source: evals/cases/adding-and-retiring-plugins.json:4-90, checked 2026-12-20.
- Each negative owner exists in agent-skills 6d9652ef and in brain 0.15.0. Source: /Users/peterkloss/.claude/plugins/cache/acmelabs/brain/0.15.0/skills, checked 2026-12-20.
- Gemini CLI and Antigravity CLI install a plugin from its repository URL, not as `<name>@acmelabs`, so the Overview overstates the rule. Source: README.md:11-14 and brain docs/decisions/DEC-222-brain-installs-only-from-acmelabs.md:26, checked 2026-12-20.
- In the todos move, the entry of the first release says that todos moved and the release notes give the commands. Source: todos docs/decisions/DEC-068-one-marketplace.md:25 on origin/drop-own-marketplace, checked 2026-12-20.
- The glossary says a registry file holds the entry that lists a plugin and a host installs plugins, so "a host that lists it" misuses the terms. Source: GLOSSARY.md:21-22 and GLOSSARY.md:35-36, checked 2026-12-20.
- The Codex local-marketplace steps, the `<name>@inline` name and the refused second `acmelabs` marketplace match the recorded runs. Source: brain docs/research/RES-318-codex-and-claude-installs-without-own-marketplace.md:21 and :30, checked 2026-12-20.
- The brain guide runs `codex plugin marketplace remove acmelabs` only if the GitHub marketplace was added, but the skill runs it always. Source: brain docs/install/codex.md:25-30, checked 2026-12-20.
- The tested host versions are in the capabilities file, not in the skill. Source: docs/agents/capabilities.md:11-13, checked 2026-12-20.
- The field order in Step 3 matches both registry files of this repository. Source: jq keys_unsorted over .claude-plugin/marketplace.json and .agents/plugins/marketplace.json, checked 2026-12-20.
- The Retired paragraph of the fixture says the repositories of retired plugins are gone, and eval 2 does not check that the agent keeps it true for todos. Source: evals/fixtures/adding-and-retiring-plugins/marketplace/README.md:31 and evals/cases/adding-and-retiring-plugins.json:69-74, checked 2026-12-20.

## Results

S = `.agents/skills/adding-and-retiring-plugins/SKILL.md`, C = `evals/cases/adding-and-retiring-plugins.json`, F = `evals/fixtures/adding-and-retiring-plugins/`. A result with no file letter is for S. Tiers 1 and 2 ran on 2026-12-20 in a scratch copy of agent-skills `6d9652ef`, as DEC-001 says.

### Rules

| Item | Result | Where, or why N/A |
|---|---|---|
| R01 | pass | S is the one file in its folder, named `SKILL.md`. The folder is in `.agents/skills/`, not `skills/`: N/A for location by DEC-002. |
| R02 | pass | S:1-4; Tier 1 parses it with no error. |
| R03 | pass | S:2 `adding-and-retiring-plugins` equals the folder name. |
| R04 | pass | S:3 "Adds a plugin to the ACMElabs marketplace or retires one". |
| R05 | pass | S:3 "Use when you change an entry …". |
| R06 | pass | S:3 says what and when; it lists no steps. |
| R07 | pass | S:3, 318 characters. |
| R08 | pass | S:1-4, `name` and `description` only. |
| R09 | pass | S:3 is in double quotes; S has no tab. |
| R10 | pass | The name has not changed since dc3a0b8 and was not published under another name. |
| R11 | pass | S:8-10, two sentences. |
| R12 | pass | S:12-18 five triggers; S:20 "**NOT for:**". |
| R13 | pass | S:45-95 `### Step 1` to `### Step 5`; S:122-125 numbered; S:101-118 one part per host. |
| R14 | fail | S:118 "remove the plugin and add it again" and "remove the local marketplace and add `acmelabs-15/marketplace` again" give no command, though brain `docs/install/codex.md:29`, `:40` has them. S:99 "load a clone of the branch" gives no clone command. The other steps pass (S:49-53, 83-95, 103-116). |
| R15 | pass | S:35-41. |
| R16 | pass | S:49-53, 59-62, 83-95, 103-116. |
| R17 | fail | Table form passes (S:129-140). No row for skipping the post-merge install (S:88) or for leaving the Retired paragraph unchecked (S:125). |
| R18 | pass | S:142-152. |
| R19 | pass | S:154-170, each `- [ ]` names a command or a file state. |
| R20 | pass | S:8, 12, 22-125, 127, 142, 154. The rules (S:22) come before the process; SA:46 calls the order a recommended pattern, and Step 1 checks against those rules. |
| R21 | N/A | S has no `## The … Workflow` section. |
| R22 | pass | S:43-125 are steps; S:22-31 are the rules Step 1 checks. |
| R23 | pass | S:158-163, 167-170 each ask for a command result or a file state. |
| R24 | pass | Each section changes what the agent does; S:31 is the weakest (Rewrites 3). |
| R25 | pass | S names no model; `claude` and `codex` are the hosts the skill is about. |
| R26 | pass | No model workaround. S:50 and S:52 overlap, but S:50 stops before a clone when the tag is missing. |
| R27 | pass | S rests on recorded runs: RES-318:28-31, DEC-222, DEC-068. |
| R28 | N/A | S names no other skill. |
| R29 | pass | S, C and F are in English. |
| R30 | pass | S has 170 lines. |
| R31 | pass | No supporting file; no reference block is over 50 lines. |
| R32 | pass | S and F: no empty folder (`find -type d -empty` prints nothing). |
| R33 | N/A | No supporting `.md` file. |
| R34 | N/A | No supporting document. |
| R35 | N/A | No shared material. |
| R36 | N/A | No supporting file. |
| R37 | pass | The inline blocks have 2 to 6 commands (S:49-53, 109-116); a script would not do more. |
| R38 | N/A | No script. |
| R39 | pass | C exists. |
| R40 | pass | C:4-25 five positive, C:26-43 four negative, C:45-90 three behavioral. |
| R41 | pass | C:6, 10, 14, 18, 22 are user paraphrases; `top_k` 3, and 1 for the signature ask at C:7. |
| R42 | pass | C:29, 33, 37, 41 each name an `owner` that exists. |
| R43 | pass | C:46-89 have `id`, `kind`, `prompt`, `expected_output`, `files`, `expectations`. |
| R44 | pass | C:51-53, 66-68, 81-83 name F, which holds `marketplace/` and `widgets/`. |
| R45 | pass | C:55-58, 70-73, 85-88 check files or the content of the reply. |
| R46 | pass | Tier 1: 0 errors, 0 warnings. Tier 2: rank-1 100 % (117 of 117), no collision. Run by hand from a pinned copy: N/A for CI by DEC-001. |
| R47 | pass | C:79 (eval 3) has time pressure and authority. No sunk-cost case (Follow-ups). |
| R48 | pass | No vocabulary gap shows (rank-1 100 %), and no positive prompt changed after c8eb28d. |
| R49 | pass | No skill in this repository or in brain 0.15.0 covers ACMElabs registry entries. |
| R50 | pass | c3788bf and b1d2206 change only S, C and the audit records; Tier 1 passes the frontmatter. |
| R51 | N/A | The repository has no `AGENTS.md` or `CLAUDE.md`, and S tells nobody to copy a repository file. |
| R52 | N/A | The repository has no `AGENTS.md`. |

### Patterns

| Item | Result | Where, or why N/A |
|---|---|---|
| P1.1 | pass | S:2-3. |
| P1.2 | pass | S:3, one line, no angle brackets. |
| P1.3 | pass | S:3 "Adds". |
| P1.4 | pass | S:3, one "Use when" that names files and tasks. |
| P1.5 | pass | S:3 "even for a one-line edit" covers the edit that looks too small for the skill. |
| P1.6 | N/A | Optional. The triggers are files, and S:3 names `marketplace.json`. |
| P1.7 | pass | 318 characters. |
| P1.8 | N/A | Optional; not used. |
| P2.1 | pass | S:6. |
| P2.2 | pass | S:8, S:12. |
| P2.3 | pass | S:22-125. |
| P2.4 | pass | S:127, 142, 154. |
| P2.5 | N/A | No See Also. |
| P2.6 | N/A | The skill works in any session. |
| P3.1 | pass | S:10, 52 words; opens with the rule. |
| P3.2 | pass | S:10, second sentence. |
| P3.3 | pass | S:14-18, five gerund fragments. |
| P3.4 | pass | S:20. |
| P3.5 | pass | S:20 gives a reason for each exclusion. |
| P3.6 | N/A | A plugin release belongs to the plugin repository's own process (DEC-068:17), not to a skill. |
| P3.7 | N/A | No fuzzy trigger term. |
| P4.1 | pass | S:45, 57, 66, 77, 81. |
| P4.2 | pass | Same lines; each title starts with a verb. |
| P4.3 | fail | No pipeline of the five Adding steps; S:35-41 shows the tasks only. |
| P4.4 | pass | S:35-41; each leaf is a section or "stop". |
| P4.5 | pass | S:47, 55, 99, 122-125; S:64 packs three actions (Rewrites 4). |
| P4.6 | pass | `bash` fences at S:49, 83, 90, 103, 109. The tested host versions are in `docs/agents/capabilities.md:11-13`. |
| P4.7 | fail | The stop at S:38 and S:55 hands back to the user with no report template; C:55-56 grade exactly that reply. |
| P4.8 | N/A | The artifacts are JSON entries and a README row; S:75 uses an existing entry as the template. |
| P4.9 | pass | S:38, S:55. |
| P5.1 | pass | S:129. |
| P5.2 | pass | 10 rows. |
| P5.3 | pass | S:131-140 quoted; first person at S:132, 133, 136. |
| P5.4 | pass | Each Reality cell ends in an action. |
| P5.5 | pass | S:132 "also when someone asks for the entry today". |
| P6.1 | pass | 9 bullets. |
| P6.2 | pass | S:144-152. |
| P6.3 | pass | S:145 quotes "for now". |
| P6.4 | pass | Bare list. |
| P7.1 | pass | S:156, S:165. |
| P7.2 | pass | 6 and 4 items. |
| P7.3 | fail | S:163 needs an install after the merge, which the agent often cannot do; S does not say to report it as not done. |
| P7.4 | fail | No box for S:118 (put the GitHub marketplace back after a try), S:70-73 (field order) or S:75 (`homepage` and `repository` without `.git`). |
| P7.5 | pass | S:156, S:165. |
| P8.1 | pass | 170 lines. |
| P8.2 | pass | H1, H2, H3; no level skipped. |
| P8.3 | pass | Each prose paragraph is one line. |
| P8.4 | pass | S:59, 70, 129. |
| P8.5 | pass | S:26-29, 101, 107. |
| P8.6 | N/A | S shows the correct source (S:59-62) and names the bad forms once (S:147). A BAD sample adds the banned form to the context (writing-for-agents, Negation). |
| P8.7 | pass | Commands in `bash` fences; the tree at S:35 has no tag. |
| P8.8 | pass | No emoji. |
| P8.9 | pass | No blockquote. |
| P9.1 | pass | S:24, 36, 47. |
| P9.2 | pass | Mean 12.8 words over 113 sentences; the long ones are in Rewrites. |
| P9.3 | fail | S:26 (rule 1: the reason is only at S:10 and S:131), S:27 (rule 2: no reason), S:70-73 (field order: no reason). |
| P9.4 | pass | "one commit" (S:55), "exit 0" (S:88), "one-line edit" (S:3). |
| P9.5 | pass | No hedge words. |
| P9.6 | pass | Only "NOT" at S:20. |
| P9.7 | N/A | The inputs are ACMElabs' own plugin repositories. |
| P10.1 | pass | All code is short and inline. |
| P10.2 | N/A | No supporting file. |
| P10.3 | N/A | No script. |
| P10.4 | N/A | No supporting reference. |
| P10.5 | N/A | No long checklist file. |
| P10.6 | N/A | No shared material. |
| P10.7 | N/A | No script. |
| P10.8 | pass | brain and todos recur (S:27, 31; F `marketplace/`); `widgets` in C and F. |
| P10.9 | N/A | The commands are the hosts' own CLIs in one repository. |
| P11.1 | N/A | S names no skill. |
| P11.2 | N/A | No skill covers the same ground. |
| P11.3 | N/A | S names no skill. |
| P11.4 | N/A | No close neighbor skill. |
| P11.5 | pass | S restates no skill. |
| P12.1 | pass | C:2-3, 45. |
| P12.2 | pass | C:4-25, five positives, `top_k` 3 by default. |
| P12.3 | fail | The one-line edit that S:3 names has no `top_k: 1` positive; C:22 comes closest, at 3. |
| P12.4 | pass | C:26-43, four negatives, each with an owner; near misses at C:28 (remove) and C:40 (release, tag). |
| P12.5 | pass | C:46-89; 4 expectations each; `files` names F. |
| P12.6 | pass | C:48, 63, 78 `execution` with `files`. |
| P12.7 | pass | C:76-90. |
| P12.8 | pass | C:55-58, 70-73, 85-88. |
| P12.9 | pass | F is `evals/fixtures/adding-and-retiring-plugins/`; no `evals/plugin/` guard fixture (optional). |

## Rewrites

Each passage passes its items but reads worse than the agent-skills skills, or breaks ASD-STE100 (over 20 words in a step, over 25 in a description, one concept with several names).

1. S:10, the Overview (22 and 30 words; also Fact check 1). Rewrite: "Every ACMElabs plugin installs in Claude Code and Codex only as `<name>@acmelabs`, from the registry files in this repository. Its plugin repository is a plugin only. A wrong entry breaks the install for every user. A marketplace file in a plugin repository gives users a second install name, and that name gets no updates after the file goes."
2. S:29, rule 4 (33 words). Rewrite: "**A plugin with npm packages for development uses a plugin folder.** Claude Code installs all npm packages of a plugin whose root has a `package.json` and a lockfile, also the development packages. A plugin folder without these files keeps the install small."
3. S:31, the two-step move (28 words; also Fact check 2). Rewrite: "A plugin repository that still has its own marketplace file removes it in two releases. The first release keeps the file; its entry says that the plugin moved, and the release notes give the commands. The second release removes the file. After it, users of `<name>@<name>` get no updates (todos DEC-068)."
4. S:64, three actions in one sentence. Rewrite: "Write the URL in full, with `https://` and `.git`. Claude Code resolves `owner/repo` shorthand to an SSH remote, which fails on a machine with no SSH key loaded. Set `ref` to `latest`. Add no `version` key: the tag decides what installs, and a version string here goes stale at the next release."
5. S:68 (23 words, "that is"). Rewrite: "Add one entry to the registry file of each host that has a plugin manifest in Step 1:"
6. S:79 (31 words). Rewrite: "Add a row to the **Plugins** table of `README.md`. The first cell is the plugin name, linked to the plugin repository. The second cell is the entry's description, then the hosts, for example "For Claude Code and the Claude app only.""
7. S:124 (31 words). Rewrite: "In `README.md`, remove the plugin's row from **Plugins**. Add a row to **Retired** with the name, the date and what users do instead. When nothing replaces the plugin, write "Nothing replaces it.""
8. S:113 runs `codex plugin marketplace remove acmelabs` always; brain `docs/install/codex.md:26-30` runs it only if the GitHub marketplace was added. Rewrite S:118, first sentence: "Codex refuses a second marketplace with the name `acmelabs`. So if you added the GitHub marketplace, the first `remove` takes it away; otherwise skip that command."
9. S:15, S:88, S:138 say a host "lists" a plugin (also Fact check 3). Rewrite: S:15 "… its keywords or the registry files that list it."; S:88 "… in each host whose registry file lists it:"; S:138 "Try the branch in each host whose registry file lists the plugin."
10. One concept, four names: "the ACMElabs marketplace" (S:3), "this repository" (S:10, 20, 26), "`acmelabs-15/marketplace`" (S:118) and "the GitHub one" (S:118). Rewrite: keep "this repository" in the body, and write "the GitHub marketplace `acmelabs-15/marketplace`" at its first use in S:118 and "the GitHub marketplace" after that. Keep "the ACMElabs marketplace" in the description, where it is trigger vocabulary.
11. S:131 "Brain's statusline also ignores the project settings under `brain@brain`". RES-318:19 says only the user settings apply. Rewrite: "Under `brain@brain`, Brain's statusline reads only the user settings (RES-318)."
12. S:3, second sentence (34 words, two names for one branch: "change an entry" and "list … a plugin"). Rewrite: "Use when you add, change or retire an entry in either marketplace.json, try a plugin branch before its release, or find a marketplace.json in a plugin repository, even for a one-line edit." Run Tier 2 again after this change.

## Fact check

| # | Skill | Record | Mismatch |
|---|---|---|---|
| 1 | S:10 "Every ACMElabs plugin installs only as `<name>@acmelabs`" | `README.md:11-14`; brain DEC-222:26 | Gemini CLI and Antigravity CLI install from the repository URL. S:20 says so too, so S contradicts itself. Rule 1 (S:26) has the correct scope: "Claude Code and Codex". |
| 2 | S:31 "whose entry tells `<name>@<name>` users how to move" | todos DEC-068:25 | The entry says that todos moved; the release notes give the commands. |
| 3 | S:15, S:88, S:138 "the hosts that list it", "each host that lists it" | `GLOSSARY.md:21-22`, `:35-36` | A host installs plugins; a registry file holds the entry that lists a plugin. S:159 ("each host it is listed for") uses the terms correctly. |

Checked and matching: rules 2-4 and S:64 against `README.md:52-69`; S:20 against DEC-222:26; S:26 against DEC-222:15, :22 and DEC-068:15; S:75 and S:72-73 against both registry files; S:79 and S:124 against `README.md:19-29`; S:101 against RES-318:21 and brain `docs/install/claude-code.md:19-24`; S:107-118 against RES-318:30 and brain `docs/install/codex.md:15-40`; S:123 against `README.md:31-33`; S:131 "each release syncs two more files" against DEC-222:19. No _Avoid_ word of `GLOSSARY.md` is in S. C:10 says "plugin registry", but a trigger prompt is in the user's voice, so the glossary does not bind it. The fixture README (`F/marketplace/README.md`) is an older copy of `README.md` without lines 37-39 and 71-104; it contradicts nothing in S.

## Follow-ups
- Fix R14: give the commands at S:118 (`codex plugin remove <name>@acmelabs`, `codex plugin add <name>@acmelabs`, `codex plugin marketplace remove acmelabs`, `codex plugin marketplace add acmelabs-15/marketplace`), and a clone command at S:99.
- Fix R17: add a row for "It validates, so the install works." (validation does not install the plugin; install it in each host after the merge), and a row for "The Retired paragraph was true before." (it speaks for every row; read it again).
- Fix P4.3: put the five Adding steps as a pipeline on the tree leaf at S:37, for example "check tag → source → entries → README → validate".
- Fix P4.7: give the Step 1 stop a report template, for example "STOP: <path> is in <name> at `latest`." / "A plugin repository holds no marketplace file of its own." / "→ Remove it in <name>, release, then add the entry here."
- Fix P7.3: at S:163, add "or say that this check is still open, when you cannot install before the merge".
- Fix P7.4: add boxes for the field order and `.git`-less `homepage` and `repository` (S:70-75), and a Verification group "After trying a branch:" with "The GitHub marketplace is back in Codex".
- Fix P9.3: give rule 1 (S:26) and rule 2 (S:27) their reasons, and the field order (S:70-73) its reason, or keep only "Copy the shape of an entry that is already there" (S:75).
- Fix P12.3: add a one-line edit positive at `top_k: 1`, for example "Fix the typo in the todos description in marketplace.json".
- Eval 2 does not grade Retire step 4: `F/marketplace/README.md:31` says the repositories of retired plugins are gone, which is not known for todos. Add an expectation that the paragraph stays true.
- R47: there is no sunk-cost case. Decide whether one is needed (for example "the entries are already written, just commit them").
- The README section "How this repo works" (`README.md:37-69`) states rules 1-4 and the URL and version rules of S again. Decide which file is the single source of truth.
- `.claude/settings.json` adds the marketplace with `"source": "github"` and `README.md:9-10` with `acmelabs-15/marketplace`. Check whether Claude Code resolves a marketplace source to SSH as S:64 says it does for an entry source.
- Tier 3 (`run-evals.js --behavioral adding-and-retiring-plugins`) has not run. It spends tokens and needs a container with no credentials that matter (DEC-001, `README.md:103-104`).
- DEC-002 is still `proposed`; R01's location is N/A only while Peter's yes stands.

## Next action
None.
