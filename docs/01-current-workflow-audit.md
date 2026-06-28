# Current Workflow Audit

This document describes the exported workflow in `docs/reference/autops-main.n8n.json`.

## Workflow Metadata

- Name: `AutOps Main`
- Workflow ID: `AY3fKEN8GA5Z1gBf`
- Version ID: `27e2953f-8a71-418e-8293-a42c9c0206cd`
- Active: `true`
- Node count: `24`

## Implemented Inputs

### Chat Trigger

The `When chat message received` node sends chat messages directly into the `AI Agent`.

### Discord Webhook

The `Webhook` node accepts:

```text
POST /webhook/autops-discord
```

The `Edit Fields` node normalizes Discord payload data into:

```json
{
  "chatInput": "body.content",
  "channel_id": "body.channel_id",
  "sessionId": "body.channel_id"
}
```

There is no dashboard webhook in the current export.

## AI Agent

The AI Agent is configured as AutOps for a specific server:

- Owner context: `Ali Asfar`
- Server IP in prompt: `143.198.131.159`
- Operating focus: Docker containers on that server.

The system prompt allows read-only commands and prohibits direct destructive or modifying commands. It instructs the agent to propose restarts instead of executing them.

Read-only examples in the prompt:

- `docker ps`
- `docker logs`
- `docker inspect`
- `df -h`
- `free -m`
- `uptime`
- `cat`, `ls`, and `grep` on log files

Corrective actions are supposed to be proposed in this format:

```text
Proposed Action Required:
Container: <container_name>
Command: <command>
Reply with !approve <container_name> to execute or !deny <container_name> to skip.
```

Important limitation: the approval instruction uses container names, not stable action IDs.

## AI Tools

The AI Agent has these connected tools:

- OpenRouter Chat Model: `nvidia/nemotron-3-nano-30b-a3b:free`
- Simple Memory buffer.
- Pinecone Vector Store in retrieve-as-tool mode.
- HuggingFace embeddings for Pinecone.
- Website checker subworkflow tool.
- Server SSH subworkflow tool.
- MikroTik router subworkflow tool.

## Command Router

The `Command Router` code recognizes exactly three explicit command families:

```text
!approve <container>
!deny <container>
!logs <container>
```

Everything else is routed to the AI Agent.

Routing behavior:

- `!approve <container>` becomes route `approve`.
- `!deny <container>` becomes route `deny`.
- `!logs <container>` becomes route `logs`.
- Missing container names produce route `reply`.
- Non-command input becomes route `ai`.

## Pending Action Validation

The workflow has a Data Table lookup named `Get Pending Action` against:

- Data table name: `pending_actions`
- Data table ID: `7dzGH4JgodDLJo63`

The `Validate Pending` node:

- Bypasses validation for AI route.
- Converts `!deny <container>` into a plain reply without updating a persistent row.
- Allows `!logs <container>` regardless of pending action table contents.
- Looks for a pending row by matching `row.container` to the container name from the command.
- Pulls the command from `row.command`.

Important limitation: approvals are keyed by `container`, not by `action_id`, so concurrent pending actions for the same container are ambiguous.

## Execution Paths

### AI Path

```text
Discord Webhook
  -> Edit Fields
  -> Command Router
  -> If route == ai
  -> AI Agent
  -> Discord message
```

### Approve Path

```text
Discord Webhook
  -> Edit Fields
  -> Command Router
  -> If route != ai
  -> Get Pending Action
  -> Validate Pending
  -> Switch approve
  -> SSH_n8n_Server subworkflow
  -> Build Approve Reply
  -> Discord message
```

### Logs Path

```text
Discord Webhook
  -> Edit Fields
  -> Command Router
  -> If route != ai
  -> Get Pending Action
  -> Validate Pending
  -> Switch logs
  -> SSH_n8n_Server subworkflow
  -> Build Logs Reply
  -> Discord message
```

### Reply Path

```text
Discord Webhook
  -> Edit Fields
  -> Command Router
  -> If route != ai
  -> Get Pending Action
  -> Validate Pending
  -> Switch reply
  -> Discord message
```

## Discord Replies

The workflow posts messages to:

```text
https://discord.com/api/v10/channels/{{ channel_id }}/messages
```

Reply nodes:

- `Route 0 (ai)` posts AI Agent output.
- `Route 1 (approve)` posts approval execution result.
- `Route 2 (logs)` posts last 20 log lines.
- `Route 3 (reply)` posts validation and deny messages.

## Major Gaps

- No dashboard-specific input path.
- No browser-safe API gateway.
- No structured JSON responses for dashboard UI.
- No stable action IDs for approvals.
- No persistent incident lifecycle.
- No audit trail.
- No role-based approval checks.
- No deterministic command validation before SSH execution.
- No runbook abstraction.
- No auto-verification after fixes.
- No memory creation or review flow.
- No update path from resolved incidents to Pinecone.

