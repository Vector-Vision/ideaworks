# Guide to `05-build-prompt.md`

The prompt goes to a coding agent (Claude Code, Codex or another) that has not seen the discussion, so it must stand on its own. Fill in the real path of the backlog project. If the agent will run on another machine, tell the user to copy the project folder into the new repository, for example as `docs/brief/`.

```markdown
# Task: <Name> - <one sentence>

## Context
Why the project exists, for whom, what problem it solves.
Read first: `<path to the project folder>` - 01-definition.md (main specification), 02-04, 06-measurement.md, 07-distribution.md, mockup/, notes.md, brand/.

## Non-negotiable rules
- (security, licences, credentials, level of autonomy, no private data in the repository...)

## Learning mode (only if the project is also for learning)
You write the code, the user learns: explain what and why before each larger step, add a document per layer
to `docs/learning/`, record decisions as ADRs with rejected alternatives.

## Do not reinvent the wheel
Build or adopt table (from the definition).

## Step 0 - decision gate
Research, check assumptions, choose an option -> ADR in `docs/adr/` -> **wait for approval**.

## Goals and success criteria
## Measurement - what the program must record or allow so that 06-measurement.md can be evaluated
## Scope by version (checkboxes, acceptance criteria for each version)
## Out of scope
## Technology and architecture
## Result - form, outputs, API
## Design - follow 04-design.md, the mockup and brand/BRAND.md
## Conventions
- Languages of comments, documentation and README: <from ideaworks.json>
- Git: main -> feature/... or fix/..., small commits, pull request, review, merge, delete the branch
- Code: clear names, comments that explain why, no dead code, tests for the main scenarios
- Security: validate inputs, least privilege, no secrets in code or logs, pinned dependencies with known licences
- Repository: <public/private>, licence <...>
## Procedure
1. Read the material and ask clarifying questions.
2. Step 0 -> approval.
3. Plan -> approval.
4. Small steps with tests; end each version with a demonstration.
5. Record pitfalls in `docs/troubleshooting.md` (problem -> cause -> solution).
6. Before release stop and tell the user to run the release review in a separate session.
## What to avoid
```

Leave out the parts that the project level does not need. Before handing it over, offer the design gate (`review-project`).

When it is done, set the status to 🚀 Ready, unless brand or mockup is still pending.
