# Running the specialist roles

The roles are defined once, in the plugin's `agents/` folder (`../../../agents/<role>.md` from this file).

1. **Claude with plugin agents:** launch `ideaworks:<role>`.
2. **Codex, or any host without plugin agents:** read the role file, ignore its frontmatter, and start a general subagent with the text below the frontmatter as its instructions, plus the input. Codex plugins do not register the files as custom agents.
3. **No subagents available:** do the role's work in the main conversation, and tell the user that the review was not independent.

A reviewer must not be the author. Never ask the agent that wrote the code to review it in the same context. When the user has both Claude and Codex, suggest reviewing in the one that did not write the code.

Always pass: the idea or files to work on, the reply language, and the current date for research. A role sees nothing of the discussion. Leave out customer names and confidential details, because research roles send search queries to the web.

Run research in the background when the host allows it and continue the discussion. The roles are read-only: they return findings, and the main conversation edits the files.
