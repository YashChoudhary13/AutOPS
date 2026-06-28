---
type: n8n
status: active
tags:
  - autops
  - n8n
---

# n8n Current Workflow

Primary source: `reference/autops-main.n8n.json`.

Formal audit: [[01-current-workflow-audit]].

Canonical note: [[Current Workflow Summary]].

## Built Today

- Discord webhook input. Exact webhook paths are intentionally omitted from vault notes.
- Chat trigger.
- AI Agent.
- Simple memory.
- Pinecone retrieval.
- HTTP website-check subworkflow tool.
- SSH server subworkflow tool.
- MikroTik router subworkflow tool.
- Command router for `!approve`, `!deny`, and `!logs`.
- `pending_actions` data table lookup.
- Discord replies.

## Important Limitation

Approvals currently use container names, not action IDs.

## Related

- [[Workflow Backlog]]
- [[Command Router Spec]]
- [[Safety and Permissions Model]]
