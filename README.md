# backstage-verification-game

Interactive backstage verification and cascade physics game.

## Verified agent handoff

The repository also includes a small prompt-building helper at \`scripts/verified-agent-handoff.sh\`. It is deliberately separate from \`aigame.html\`: the game remains the interactive demonstration, while the script packages repository evidence for a local coding-agent session.

From the repository root, run:

\`\`\`bash
agy -p "$(bash scripts/verified-agent-handoff.sh)"
\`\`\`

By default, the helper requires two local input files in the repository root:

- \`ROBOT_MODE_CONSTRAINTS.md\` — the operating constraints to include.
- \`ANTIGRAVITY_TASKS.md\` — the current task list.

The root \`AGENTS.md\` is an additional project operating note. The helper explicitly includes it in the assembled prompt when present, so this behavior does not depend on whether a particular CLI automatically discovers that filename.

These inputs are not game assets, and the helper does not create or commit the two local input files. Keep them local if they contain private instructions or project notes. You can provide different paths (absolute or relative to the repository root) for the constraints and task files:

\`\`\`bash
agy -p "$(bash scripts/verified-agent-handoff.sh ./agent/constraints.md ./agent/tasks.md)"
\`\`\`

The generated prompt includes the current branch and HEAD, \`git status\` (including untracked paths), the staged diff, the unstaged tracked diff, the root \`AGENTS.md\` when present, the constraints file, and the task file. Untracked file names appear in the status section, but their contents are not read automatically; only the explicitly selected instruction files are included.

The helper writes the prompt to standard output. It does not create \`INJECT_PROMPT.txt\`, invoke the agent, or modify the working tree. To inspect the assembled prompt before passing it to an agent, redirect it to a temporary file:

\`\`\`bash
bash scripts/verified-agent-handoff.sh > /tmp/verified-agent-prompt.txt
less /tmp/verified-agent-prompt.txt
agy -p "$(cat /tmp/verified-agent-prompt.txt)"
\`\`\`

**Review before forwarding:** staged and unstaged diffs may contain secrets or private data. Inspect the prompt before sending it to any agent or remote service. The \`ALL_TASKS_COMPLETE\` string is only a model-reported marker, not independent proof that the work or tests are correct; verify the resulting repository state separately.
