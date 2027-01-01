---
name: idea-backlog
description: "Rules for running an idea backlog: how to discuss project ideas and how projects are stored in a .backlog folder. Use when the user discusses ideas for future projects, continues a backlog project, or asks for a project's status, GitHub strategy, design plan or build prompt. Triggers: 'continue project X in the backlog', 'what is in my backlog', 'write the build prompt', 'pokračujme na projektu v backlogu', 'připrav prompt'."
---

# Ideaworks: the idea backlog

The backlog folder (by default `.backlog`) is an incubator. Ideas are discussed first. When a discussion produces something worth building, it becomes a **project folder**: a package ready to hand to a coding agent.

Related skills: `setup-backlog`, `new-idea`, `summarize-idea`, `create-project`, `name-ideas`, `brand`, `measure-project`, `review-project`.
Specialist roles: `competition-scout`, `name-checker`, `brand-designer`, `devils-advocate`, `measurement-designer`, `code-reviewer`, `security-reviewer`, `app-auditor`. Before using one, read `references/running-roles.md`.

## Find the backlog and its settings

Follow `references/locating-the-backlog.md`. Never assume a path. If there is no backlog, a discussion can still go ahead; only saving a project needs `setup-backlog`.

Reply in the user's language. Write project files in the `language` set in the backlog's `ideaworks.json`.

## Discussion mode

- While the user is only discussing, **create no files**. If they say so mid-task, stop at once.
- The **main conversation** leads the brainstorming, because the best ideas come from the user's reactions. Specialist roles only do separable work: research, verification, review.
- Method:
  1. **Key constraints**, at most 3 questions at a time: audience, public or private, platforms, budget, subscription or pay-per-use AI, hardware, how much automation, whether it is also a learning project.
  2. **Competition early.** Run `competition-scout`. If the added value is small, say so honestly and **reframe** the idea.
  3. **Legal and licensing traps**: terms of service, library licences, personal data, use of subscription credentials in third-party tools.
  4. **Three options** in a comparison table (effort, immediate benefit, long-term potential, risk) with a recommendation. The user decides.
  5. **Explain the principle** with an analogy, a diagram or a worked example when something is unclear.
  6. **Do not reinvent the wheel.** Separate what to build (core, differentiation, learning) from what to adopt.
  7. Before creating a project, offer `summarize-idea`, and optionally `devils-advocate`.
  8. Offer to create the project at most once every few turns.

## Structure

```
.backlog/
├── README.md             project index: project, summary, status, repo, updated
├── AGENTS.md             folder rules (read by Codex)
├── CLAUDE.md             imports AGENTS.md (read by Claude)
├── ideaworks.json        settings
├── _template/            files copied into each new project
└── <slug>/
    ├── README.md         project card: status, principles, files, "Do not forget"
    ├── 01-definition.md  see references/definition.md
    ├── 02-name.md        chosen name, collisions, rejected names
    ├── 03-github.md      visibility, licence, structure, languages, CI
    ├── 04-design.md      direction, colours, typography, plan of design outputs
    ├── 05-build-prompt.md  see references/build-prompt.md
    ├── 06-measurement.md what to measure, baseline, results, see measure-project
    ├── 07-distribution.md  users, installer, signing, maintenance, life cycle
    ├── notes.md          discussion summary and dated decisions
    ├── reviews/          optional, reports from review-project
    ├── mockup/index.html optional clickable mockup
    └── brand/            optional, see the brand skill
```

- Project folders use a `kebab-case` slug. Folders starting with `_` or `.` are not projects.
- Minimum for a new project: `README.md`, `01-definition.md`, `notes.md`.
- If an existing backlog uses other file names or another language, **keep its convention**. Do not rename the user's files.

## Project level

Every project has a level in its card: **Personal**, **Public** or **Commercial**. It decides how much is needed, see `references/levels.md`. Projects created before levels existed get one when it first matters; ask, do not guess.

## Statuses

| Status | Meaning |
|---|---|
| 💡 Idea | Created, definition in progress |
| 🔍 Discussion | Scope, audience and technology being clarified |
| 📐 Defined | Definition, name and GitHub strategy done |
| 🎨 Design | Brand or mockup done |
| 🚀 Ready | Build prompt done |
| 🏗️ In development | Repository exists (link it) |
| ✅ Released | Version released; add the version number, for example `✅ Released 1.0.0` |
| ⏸️ Postponed / ❌ Rejected | Reason in `notes.md` |

Update the status in the project card **and** in the root `README.md`.

## GitHub strategy

| Criterion | Public | Private |
|---|---|---|
| Company or customer data, internal logic | | ✔ |
| Useful to a community, portfolio, open source | ✔ | |
| Commercial intent | | ✔ (for now) |
| Built for a specific client | | ✔ |
| Part of an existing private project | | ✔ |

These criteria come before `defaultVisibility` in the settings. If they conflict, ask. A public repository gets a licence, `SECURITY.md` and CI. Git flow: `main`, then `feature/...` or `fix/...`, small commits, pull request, review, merge, delete the branch.

## When to do design

- **Brand** only for a standalone app, right after the name is chosen. A module uses its host's brand.
- **Mockup**: a clickable mockup is the visual basis for anything with a UI, so make it before the build prompt: for a module once the option is chosen, for a standalone app after the brand. A tool without UI does not need one.
- Record outputs that wait for a decision in `04-design.md` and in the card under "Do not forget".

## Rules

- Write only what was said or agreed. Mark assumptions as a proposal or an open question.
- After each decision update **every affected file**.
- Read a file before changing it. Never delete a project without an explicit request.
- Never put passwords, keys, tokens or customer data into the backlog.
- Reviews are **advisory**. The user may continue despite any finding; record the decision and the reason in `notes.md`.
- "Released" belongs to one version. A later version needs its own review.
- Finish with a short summary of what changed and one next step.
