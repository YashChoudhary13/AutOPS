---
Status: Active
Source Docs:
  - docs/01-current-workflow-audit.md
  - docs/06-progress-status.md
  - docs/08-agent-handoff-guide.md
Last Updated: 2026-06-27
---

# Current Workflow Summary

## What It Currently Does

The current n8n workflow is a small but real automation path. It supports Discord-originated messages, routes a few explicit commands, sends other input to the AI Agent, uses retrieval and tool workflows, and replies back to Discord.

Built today:

- Discord webhook input.
- Chat trigger.
- AI Agent.
- Simple memory buffer.
- Pinecone retrieval tool.
- HTTP website-check subworkflow tool.
- SSH server subworkflow tool.
- MikroTik router subworkflow tool.
- Command router for `!approve`, `!deny`, and `!logs`.
- One `pending_actions` lookup.
- Discord replies.

## Trigger / Input Sources

- Chat trigger routes directly to the AI Agent.
- Discord webhook input is normalized into `chatInput`, `channel_id`, and `sessionId`.
- There is no dashboard webhook yet.

Exact webhook URLs and sensitive operational values are intentionally not stored in this vault note.

## Command Router Behavior

Current explicit commands:

```text
!approve <container>
!deny <container>
!logs <container>
```

Everything else routes to the AI Agent.

## Discord Webhook Behavior

Discord messages enter the workflow, are normalized, routed, and replied to through Discord message calls.

Current reply paths:

- AI output.
- Approval execution result.
- Logs output.
- Validation/deny reply.

## Error Handling

Current behavior is limited:

- Missing container names produce a plain reply.
- Missing pending action produces a plain reply.
- Logs are allowed regardless of pending action table contents.
- Denial replies without confirmed persistent state update.

## Limitations

- No dashboard input path.
- No browser-safe API gateway.
- No structured dashboard JSON.
- No stable action IDs.
- No persistent incident lifecycle.
- No audit trail.
- No RBAC.
- No deterministic command validator.
- No runbook abstraction.
- No auto-verification.
- No memory creation/review flow.

## Source Notes

This note extracts current behavior from `01-current-workflow-audit.md` and status docs. Sensitive operational values from the workflow audit are intentionally omitted.

