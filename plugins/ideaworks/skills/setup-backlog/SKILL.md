---
name: setup-backlog
description: "Create or connect the .backlog folder that Ideaworks uses, and save its settings. Use on first run, when no backlog is found, or when the user wants to move it or change its language. Triggers: 'set up my idea backlog', 'create the .backlog folder', 'založ backlog', 'nastav Ideaworks'."
---

# Set up the backlog

1. **Look first.** Follow `../idea-backlog/references/locating-the-backlog.md`. If a backlog exists, connect it; do not create a second one.
2. **Ask in one go**, with defaults:
   - Where should it be? Suggest a `.backlog` folder beside the user's projects, outside any repository.
   - Which language should the files use? Default: the language of the conversation.
   - Default visibility of new projects: public, private or ask each time (default: ask).
3. **Check privacy.** If the location is inside a Git repository, warn that ideas could be published, and offer to add the folder to `.gitignore`. Do not edit `.gitignore` without consent.
4. **Copy the contents of `assets/backlog/`** (beside this file) to the location. **Never overwrite an existing file**: in an existing backlog add only `ideaworks.json`, and add other files only if the user agrees. Do not rename the user's projects.
5. **Settings.** Fill in `ideaworks.json`. If the language is not English, translate the headings and text of the copied Markdown files, but keep file names and JSON keys.
6. **Remember the path.** Offer to save it to `~/.ideaworks/config.json`, so it is found from any project. Escape backslashes on Windows. Keep other keys already in the file:
   ```json
   { "backlogPath": "/absolute/path/to/.backlog" }
   ```
   In a hosted or temporary environment skip this step, because the file would not last.
7. **Verify**: list the folder, parse the JSON files, and report the path. Suggest `new-idea` as the next step.
