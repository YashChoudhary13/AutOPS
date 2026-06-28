---
Status: Active
Source Docs:
  - docs/08-agent-handoff-guide.md
  - docs/09-obsidian-vault-structure.md
Last Updated: 2026-06-27
---

# Git Strategy

Git is the version history layer for code, docs, and vault notes.

## Branching Approach

Suggested branch prefix:

```text
codex/
```

Use focused branch names:

- `codex/docs-vault-setup`
- `codex/action-id-approvals`
- `codex/dashboard-mvp`
- `codex/api-autops-gateway`

## Commit Message Expectations

Use concise intent-based commits:

```text
docs: populate Obsidian vault notes
workflow: add action-id approval validation
api: add autops command route
ui: build dashboard app shell
```

## How To Summarize Agent Changes

Each summary should include:

- Files changed.
- Why they changed.
- Verification performed.
- Remaining risks.
- Next safest step.

## What Should Be Committed

- Source code.
- Formal docs.
- Vault notes.
- Templates.
- Non-sensitive workflow exports or sanitized references.
- Tests and fixtures.

## What Should Not Be Committed

- `.DS_Store`.
- Secrets or credentials.
- Private keys.
- Tokens.
- Raw webhook URLs.
- Local environment files with sensitive values.
- Generated dependency folders unless explicitly required.

## Source Notes

This strategy is based on the handoff guide and vault structure docs.

