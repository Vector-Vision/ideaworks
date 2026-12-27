# Contributing

1. Update `main` and create a branch: `feature/...` or `fix/...`.
2. Make small commits.
3. Run `node scripts/validate.mjs` (Node.js 18 or newer) and, with Claude Code, `claude plugin validate .`.
4. Open a pull request against `main`.

## Where things are

- `plugins/ideaworks/skills/`: shared by Claude and Codex, so describe steps, not one host's tool names.
- `plugins/ideaworks/agents/`: the single definition of each role. Claude registers them as agents; Codex reads them through `running-roles.md`.
- `plugins/ideaworks/skills/setup-backlog/assets/backlog/`: the starter structure.

Write instructions in English. For a release, change the version in **both** `plugin.json` files and in `CHANGELOG.md`.

No personal paths, names, e-mail addresses or real backlog projects in examples. To check for your own private words as well:

```bash
IDEAWORKS_PRIVATE_TERMS="my-client,my-project" node scripts/validate.mjs
```
