<p align="center"><img src="plugins/ideaworks/assets/icon.png" width="128" alt="Ideaworks icon: a spark with three branches"></p>

# Ideaworks

**English** | [Čeština](README.cs.md)

**From a loose idea to a project brief ready for a coding agent.** A free plugin for Claude Code and Codex.

## What it is for

You have an idea for an app or a tool, and you want to know whether it is worth building before you write any code. Ideaworks guides you through it in an ordinary conversation:

1. You **discuss** the idea and clarify who it is for and what limits it.
2. You find out **what already exists** and where your idea adds something.
3. The concept gets **challenged**: weak spots, risks, false assumptions.
4. You choose a **name** and check it for collisions.
5. If you want, you get a **logo, icon and banner**.
6. The result is saved to your own **`.backlog`** folder, with a definition, decisions and a **prompt for the agent that will build it**.

7. An agent designs **how to measure the benefit**, based on what you are building and why.
8. Before release, independent agents **review the code, its security and the app as a whole**.

You decide at every step, and nothing is saved until you agree. Ideaworks replies in your language.

## What you need

- [Claude Code](https://code.claude.com/docs) or [Codex](https://developers.openai.com/codex), signed in
- Git, which the installation uses to download the plugin
- Only for PNG logos and icons: an SVG renderer, such as `rsvg-convert` or Inkscape

## Installation

### Claude Code

Run in a terminal:

```bash
claude plugin marketplace add Vector-Vision/ideaworks
claude plugin install ideaworks@ideaworks
```

Check it with `claude plugin list`, then start a new session.

### Codex

Run in a terminal:

```bash
codex plugin marketplace add Vector-Vision/ideaworks
codex plugin add ideaworks@ideaworks
```

Check it with `codex plugin list`, then start a new session.

## First run

**1. Create your backlog.** Start Claude Code or Codex and write:

> Set up my idea backlog

The plugin asks where the folder should be, which language its files should use and whether new projects should be public or private by default. A good place is a `.backlog` folder beside your projects, outside any Git repository.

**2. Discuss an idea.**

> I have an idea for an app that turns my reading notes into weekly quizzes

**3. Save it, if it is worth it.**

> Create the project

**4. Hand it over.** Once the project is defined, write "Write the build prompt". Then open a new session in an empty folder and give the agent the content of `05-build-prompt.md`.

**5. Check the result before release.** Open a session that did not write the code and write:

> Review the project before release

The reviews only advise. You decide whether to release, and the plugin records your reason.

## Project levels

So that a small script does not go through the same process as a product for sale, every project has a level. You choose it when the project is created and can change it later.

| Level | For whom | What is expected |
|---|---|---|
| **Personal** | You and a few people you know | Short definition, 1-3 measures, basic review |
| **Public** | Published free of charge, or used in an organization | Also distribution, maintenance and all reviews |
| **Commercial** | Sold, or part of paid work | Also a baseline, signing and end of support |

## Settings

### Where the backlog is

The plugin uses the first location it finds:

| Order | Location | Good for |
|---|---|---|
| 1 | A path you write in the conversation | One-off use |
| 2 | The `IDEAWORKS_BACKLOG` environment variable | Several computers or profiles |
| 3 | `backlogPath` in `~/.ideaworks/config.json` | Everyday use; setup offers to create it |
| 4 | `.backlog` in the current folder or a folder above it | A backlog kept beside your projects |

Example of `~/.ideaworks/config.json`. On Windows the file is in `%USERPROFILE%\.ideaworks\`, and each backslash in the path must be doubled:

```json
{ "backlogPath": "/path/to/projects/.backlog" }
```

If the backlog is outside the folder you work in, allow access to it at the start:

```bash
claude --add-dir "/path/to/.backlog"
codex --add-dir "/path/to/.backlog"
```

### How the backlog behaves

Edit `ideaworks.json` in the backlog, or just say what you want to change.

| Key | Meaning | Default |
|---|---|---|
| `language` | Language of the backlog files | `en` |
| `docsLanguage` | Documentation language in future projects | `en` |
| `readmeLanguages` | README and user guide languages | `["en"]` |
| `codeCommentLanguage` | Language of code comments | `en` |
| `appNameLanguage` | Language of proposed names | `en` |
| `defaultVisibility` | `public`, `private` or `ask` | `ask` |
| `defaultLevel` | `personal`, `public`, `commercial` or `ask` | `ask` |
| `defaultLicense` | Licence for public projects | `MIT` |
| `platforms`, `stack`, `relatedProjects` | What you use, so you are not asked again | `[]` |

### Your own project template

New projects are copied from `_template/` in your backlog. Edit its files and the next project will follow them.

## What you can ask for

Describe it in your own words, or call a skill directly: `/ideaworks:new-idea` in Claude Code, `$ideaworks:new-idea` in Codex.

| Skill | Say, for example | What it does |
|---|---|---|
| `setup-backlog` | "Set up my idea backlog" | Creates or connects the backlog |
| `new-idea` | "I have an idea for..." | Starts a discussion, creates no files |
| `summarize-idea` | "Summarize the idea" | Shows the whole concept before you decide |
| `create-project` | "Create the project" | Saves the idea as a project |
| `name-ideas` | "Suggest names" | Proposes 9 names, checks the one you choose |
| `brand` | "Make a logo and an icon" | Creates a logo, icon and banner |
| `measure-project` | "How do we measure it?", "Did it help?" | Designs the measurement, later evaluates the result |
| `review-project` | "Is it ready to build?", "Can we release it?" | Reviews the design before development, or the finished app before release |
| `idea-backlog` | "What is in my backlog?" | Works with existing projects, writes the build prompt |

Eight specialists help along the way:

| Role | Task |
|---|---|
| `competition-scout` | Finds existing tools, overlaps and gaps |
| `name-checker` | Looks for name collisions on the web, GitHub and in package registries |
| `brand-designer` | Reviews the logo, icon and banner independently |
| `devils-advocate` | Looks for weak spots and gives a verdict |
| `measurement-designer` | Designs measures from the purpose of the project |
| `code-reviewer` | Reviews code quality and the match with the definition |
| `security-reviewer` | Looks for vulnerabilities, hidden access and leaked secrets |
| `app-auditor` | Checks personal data, logging, licences and maintenance |

In Claude Code they are plugin agents. In Codex the skills start a general subagent with the same instructions, so you will not see them in a list of agents.

## The `.backlog` folder

```
.backlog/
├── README.md              index of projects and their status
├── AGENTS.md, CLAUDE.md   folder rules for Codex and Claude
├── ideaworks.json         settings
├── _template/             template for new projects
└── my-project/
    ├── README.md          project card and status
    ├── 01-definition.md   what, why, for whom, scope, risks
    ├── 02-name.md         name and collisions
    ├── 03-github.md       visibility, licence, structure
    ├── 04-design.md       design direction
    ├── 05-build-prompt.md prompt for a coding agent
    ├── 06-measurement.md  what to measure, and the results
    ├── 07-distribution.md users, installation, maintenance
    ├── notes.md           decisions with dates
    ├── reviews/           review reports (optional)
    └── brand/             logo, icon, banner (optional)
```

You can also [copy the starter structure](plugins/ideaworks/skills/setup-backlog/assets/backlog) by hand. A backlog you already have keeps its file names.

## What the reviews cannot do

The reviewers are AI agents. They find many problems but not all of them, so "not found" does not mean "not there". A review is not a penetration test, an ISO certification or legal advice. For a commercial app, or one with sensitive data, have the important parts checked by an expert.

## Update and removal

| | Claude Code | Codex |
|---|---|---|
| **Update** | `claude plugin marketplace update ideaworks`<br>`claude plugin update ideaworks@ideaworks` | `codex plugin marketplace upgrade ideaworks`<br>`codex plugin add ideaworks@ideaworks` |
| **Remove** | `claude plugin uninstall ideaworks@ideaworks` | `codex plugin remove ideaworks@ideaworks` |

Your backlog keeps working after an update. New files, such as `06-measurement.md`, are added to older projects only when needed. Removing the plugin does not delete your backlog.

## Troubleshooting

| Problem | Solution |
|---|---|
| The skills are not offered | Start a new session, then check `claude plugin list` or `codex plugin list` |
| The plugin cannot find the backlog | Write its path in the conversation, or say "Set up my idea backlog" to connect it |
| Files cannot be written | Start with `--add-dir` and the backlog path, or approve the access |
| `config.json` is ignored on Windows | Double each backslash in the path |
| PNG files are missing from the brand | Install an SVG renderer; the SVG files work without it |
| The files are in the wrong language | Change `language` in `ideaworks.json`; it applies to new files |

## Privacy

The backlog stays where you put it. The plugin has no server and no telemetry. Your AI provider processes the conversation, and the research roles send search queries based on your idea to the web, so do not include confidential details. Keep the backlog out of public repositories.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Licence: [MIT](LICENSE).
