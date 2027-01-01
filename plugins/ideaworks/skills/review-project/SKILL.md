---
name: review-project
description: "Run an advisory quality gate on a project: a design review before development, or an independent code, security and whole-app review before release. Triggers: 'is the project ready to build', 'review the project before release', 'check the code and security', 'can we release it', 'zkontroluj projekt před vydáním', 'je projekt připravený k vývoji', 'uzavři projekt'."
---

# Review a project

Two gates. Both are **advisory**: they report and recommend, the user decides. Scope depends on the project level (`../idea-backlog/references/levels.md`). Roles are started as described in `../idea-backlog/references/running-roles.md`.

**Before either gate, find the project in the backlog.** The review often runs in the development repository, while the definition lives elsewhere. Follow `../idea-backlog/references/locating-the-backlog.md`, match the project by its name or the repository in its card, and ask if it is not clear. Read its card, level, definition, measurement plan and distribution file, and the settings in `ideaworks.json`. This folder is also where the report and the status go.

If it is not clear which gate is meant: no code yet means the design gate, existing code means the release gate.

## Gate 1: design, before development

1. Read the project files and go through `references/checklists.md`, part "Design gate".
2. Run `devils-advocate` on the definition, unless it has already judged the current version.
3. Report: **ready / ready with reservations / not ready yet**, what is missing and why it matters.

## Gate 2: release

1. Ask for the path to the code and the version, if they are not known. Note the commit and any uncommitted changes, so it is clear what was reviewed.
   - **No project in the backlog, or no definition?** Review anyway. Take the README and documentation as the statement of what the program promises, say so in the report, and propose a level from how it is distributed.
   - **Large code base?** Say beforehand that three reviewers read a lot and use a noticeable part of the user's limit. Offer a smaller scope. For a later version, review what changed since the last reviewed commit.
2. **Automatic checks.** Offer the project's own tests and linter, a dependency audit and a secret scan, if the tools are available. They run or download code: show the commands and ask first, and do not run code from a source the user does not trust. Work in a copy if a check writes files. List what was not run, including tests that were skipped.
3. Start the reviewers in parallel. Give each the path, the definition, the results of the automatic checks and the priorities from `references/checklists.md`, but not the other reviewers' opinions:
   - `code-reviewer`: quality of the code and whether it matches the definition
   - `security-reviewer`: vulnerabilities, backdoors, dependencies
   - `app-auditor`: personal data, logging, licences, distribution and maintenance
4. **Verify every P1 finding** in the code before reporting it, and reproduce it in a copy where that is safe. Mark each as *reproduced*, *confirmed in the code* or *suspected*. Correct the priority if it does not match the definition. Merge duplicates.
5. Check `06-measurement.md`. If the result has not been evaluated, offer `measure-project`.
6. Report with `references/checklists.md`, part "Report". Recommend: **release / release with reservations / do not release yet**.
7. Save it to `reviews/YYYY-MM-DD-<version>.md` in the backlog project. If the project is not in the backlog, give the report in the conversation and ask where to save it. **Do not put unfixed vulnerabilities into a public repository.**

## After the report

- Do not fix the code as part of the review. Offer it as the next step; after the fixes review again what changed.
- If the user releases despite a P1 finding, respect it. Record the finding, the decision and the reason in `notes.md`.
- Only after the user says the version is released, set `✅ Released <version>` in the card and the root README. Do not describe a project as finished for good; the next version needs its own review.

## What a review can claim

- "No backdoor was **found** in the reviewed files", never "there is none".
- "Checked **with reference to** ISO/IEC 5055", never "complies with ISO". Conformity cannot be confirmed here.
- Findings about law are points to verify with an expert, not legal advice.
- Always state what was not reviewed.
