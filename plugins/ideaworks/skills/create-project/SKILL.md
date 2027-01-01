---
name: create-project
description: "Turn a discussed idea into a project folder in the .backlog. Use only when the user agrees to save the idea. Triggers: 'create the project', 'put it in the backlog', 'make a project out of it', 'založ projekt', 'dej to do backlogu'."
---

# Create a backlog project

Follow `../idea-backlog/SKILL.md` for structure, statuses and rules.

1. **Find the backlog** (`../idea-backlog/references/locating-the-backlog.md`). If there is none, run `setup-backlog` first. If a similar project exists, ask whether to extend it.
2. Settle the **project level** (`../idea-backlog/references/levels.md`): use `defaultLevel`, or propose one from the discussion and ask. Choose a **working slug** in kebab-case until a name is chosen. Never write into an existing project folder by mistake.
3. Copy the backlog's `_template/` to `<slug>/`. If it is missing, use `../setup-backlog/assets/backlog/_template/`, or follow the convention of the existing projects.
4. Fill in the files and replace every `{{...}}` placeholder:
   - `01-definition.md`: follow `../idea-backlog/references/definition.md`; decisions from the discussion as D1...Dn
   - `02-name.md`: the working name; offer `name-ideas`
   - `03-github.md`: visibility by the criteria, licence, languages from the settings
   - `04-design.md`: direction, and when to do brand and mockup
   - `05-build-prompt.md`: follow `../idea-backlog/references/build-prompt.md`, including step 0
   - `06-measurement.md`: run `measure-project` in design mode, unless the level does not need it
   - `07-distribution.md`: what the level requires; the rest stays an open question
   - `notes.md`: discussion summary, dated decisions, open questions
   - `README.md`: project card
5. Add a row to the backlog's root `README.md`.
6. **Verify**: list the files, check that no `{{` is left and that accented characters are correct. Save as UTF-8.
7. Summarize briefly and offer one next step (`name-ideas`, `brand`, or the design gate of `review-project`).
