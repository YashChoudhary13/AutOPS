---
Status: Active
Source Docs:
  - docs/01-current-workflow-audit.md
  - docs/02-target-architecture.md
  - docs/04-data-and-api-contract.md
  - docs/05-engineering-roadmap.md
Last Updated: 2026-06-27
---

# Command Router Spec

## Purpose

The Command Router classifies operator intent, routes read-only commands, creates approval-required pending actions, and blocks unsupported or dangerous requests before they can reach execution tools.

## Input Schema

Normalized input should look like:

```json
{
  "source": "dashboard",
  "user_id": "admin_01",
  "user_role": "admin",
  "sessionId": "admin_01",
  "channel_id": "dashboard",
  "chatInput": "!diagnose website",
  "command_type": "diagnose",
  "target": "website",
  "action_id": null,
  "request_id": "dash_123",
  "received_at": "2026-06-27T00:00:00.000Z"
}
```

## Output Schema

Suggested router output:

```json
{
  "route": "diagnose",
  "source": "dashboard",
  "target": "website",
  "risk": "read_only",
  "requiresApproval": false,
  "request_id": "dash_123"
}
```

For approval-required actions:

```json
{
  "route": "pending_action",
  "action_id": "ACT-1001",
  "target": "website",
  "command": "docker restart website",
  "risk": "medium",
  "requiresApproval": true
}
```

## Currently Supported Commands

```text
!approve <container>
!deny <container>
!logs <container>
```

This is Partial and should be upgraded.

## Target Supported Commands

```text
!status
!diagnose <service>
!logs <service> [lines]
!approve <action_id>
!deny <action_id>
!incident <incident_id>
!incidents
!deploy <service> <branch>
!rollback <service>
!backup <service>
!assign-url <service> <url>
!memory add <service> <text>
!memory search <query>
!runbook <service>
!network status
!router status
```

## Unsupported Commands

Unsupported or ambiguous commands should return a structured error or safe clarification. They should not reach SSH, router, deployment, or file-system mutation tools.

## Validation Rules

- Parse command and target.
- Normalize service aliases.
- Validate source and user role.
- Validate target service/container allowlist.
- Classify risk.
- Reject blocked commands.
- Create pending action for modifying operations.
- Use action IDs for approval/denial.

## Approval Requirements

- `!approve <action_id>` only.
- `!deny <action_id>` only.
- Check pending action exists.
- Check pending status.
- Check expiry.
- Check role.
- Re-run policy validation before execution.

## Logging Requirements

Log:

- Command received.
- Route selected.
- Validation failure.
- Pending action created.
- Approval/denial.
- Execution result.
- Verification result.

## Error Behavior

Return structured errors for dashboard and concise messages for Discord.

Examples:

- Missing target.
- Unsupported command.
- Action not found.
- Action expired.
- Permission denied.
- Command blocked by policy.

## Source Notes

This note combines current command router behavior from the workflow audit with target commands from the architecture/API/roadmap docs.

