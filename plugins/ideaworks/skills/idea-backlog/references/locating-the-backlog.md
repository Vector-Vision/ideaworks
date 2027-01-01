# Locating the backlog

Use the first match:

1. A path the user gives in the conversation.
2. The environment variable `IDEAWORKS_BACKLOG`.
3. `backlogPath` in `~/.ideaworks/config.json` (on Windows `%USERPROFILE%\.ideaworks\config.json`).
4. A `.backlog` or `.Backlog` folder in the current directory or one of its parents.
5. In an app where folders are connected to the conversation, a connected folder with that name.

If several candidates exist, or the configured path is missing, tell the user and ask. If nothing is found, offer `setup-backlog`.

## No access to the folder

- **Codex CLI / Claude Code:** the folder may be outside the workspace. Ask the user to approve access or to restart with `--add-dir <backlog path>`.
- **Desktop or cloud apps:** ask the user to connect the folder. If that is not possible, produce the files as a download and say that they were not saved to the backlog.

## Settings: `ideaworks.json` in the backlog root

| Key | Meaning | Default |
|---|---|---|
| `language` | Language of the backlog files | `en` |
| `codeCommentLanguage` | Code comments in future projects | `en` |
| `docsLanguage` | Technical documentation in future projects | `en` |
| `readmeLanguages` | README and user guides | `["en"]` |
| `appNameLanguage` | Language of name proposals | `en` |
| `defaultVisibility` | `public`, `private` or `ask` | `ask` |
| `defaultLevel` | `personal`, `public`, `commercial` or `ask` | `ask` |
| `defaultLicense` | Licence for public projects | `MIT` |
| `platforms`, `stack`, `relatedProjects` | Optional context, so the same questions are not asked again | `[]` |

A missing file or key means the default.
