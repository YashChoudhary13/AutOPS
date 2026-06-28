---
Status: Active
Source Docs:
  - docs/01-current-workflow-audit.md
  - docs/02-target-architecture.md
  - docs/05-engineering-roadmap.md
Last Updated: 2026-06-27
---

# Discord Integration

## Current Discord Webhook Role

Discord is the current quick-response input and output surface. Messages enter n8n, are normalized, routed through the Command Router or AI Agent, and replies are posted back to Discord.

Exact webhook URLs and credentials are intentionally not stored in the vault.

## Events To Send To Discord

- New P1/P2 incident.
- Approval requested.
- Action approved.
- Action denied.
- Action executed.
- Verification passed.
- Verification failed.
- Deployment started/completed/failed.
- High-risk router/network events.

## Message Format Ideas

Incident:

```text
P1 Incident: Website is down
Status: HTTP check failed
Recommended action: Restart website container
Pending action: ACT-1001
```

Approval:

```text
Approval requested: ACT-1001
Service: Website
Risk: Medium
Command: docker restart website
Approve from dashboard or run !approve ACT-1001
```

## When Discord Should Not Be Used

- For exposing secrets.
- For long logs beyond a safe truncation.
- For high-risk commands without dashboard/owner review.
- As the only audit trail.
- As the primary dashboard state store.

## Dashboard And Discord Coexistence

- Dashboard is the primary control plane.
- Discord is the quick-response and alerting surface.
- Both should flow through the same normalized gateway.
- Both should use action IDs.
- Dashboard receives structured JSON; Discord receives concise messages.

## Source Notes

This note consolidates current Discord behavior from the workflow audit and target sync behavior from the architecture and roadmap docs.

