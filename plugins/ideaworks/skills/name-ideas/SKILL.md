---
name: name-ideas
description: "Propose names for a project or app and verify the chosen one for collisions. Use when the user wants name ideas or has picked a name that needs checking. Triggers: 'suggest names', 'what should we call it', 'is this name taken', 'navrhni názvy', 'jdeme na název'."
---

# Propose and verify a name

## 1. Proposal, in the conversation
- **9 names in 3 categories**, unless the user wants something else:
  - 💼 **Professional**: clear at once what it does
  - 🎨 **Abstract**: unusual, memorable, with a story
  - 🔭 **Visionary**: where it is all heading
- Table for each: name, meaning, why it fits, pronunciation.
- Language of the names: `appNameLanguage` in the settings.
- End with a short view: strongest story, lowest collision risk, what is risky.
- Do not repeat names already rejected in the project's `02-name.md`.

## 2. Verification of the choice
- Run the `name-checker` role (see `../idea-backlog/references/running-roles.md`) with the name, domain and package ecosystem.
- A collision in the **same package ecosystem** is serious.
- If the favourite collides, **keep its story**: offer 3-4 variants of the same metaphor and recommend one.
- If only the package name is taken, use a suffix such as `<name>-cli`; the command can stay short.
- This is a quick check, not a trademark clearance. Say so.

## 3. After the decision, if the project is in the backlog
- Rename the folder to the new slug and replace the working name in the project files and the root README. Check each match, so ordinary words are not changed.
- `02-name.md`: the decision, the collision table, rejected names with reasons.
- Record it in `notes.md`. For a standalone app offer `brand`.
