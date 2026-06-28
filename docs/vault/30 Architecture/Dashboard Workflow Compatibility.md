---
Status: Active
Source Docs:
  - docs/10-dashboard-workflow-compatibility.md
  - docs/02-target-architecture.md
Last Updated: 2026-06-28
---

# Dashboard Workflow Compatibility

The dashboard should connect to n8n through workflow connector profiles, not through hardcoded workflow IDs, Data Table IDs, or one person's n8n credentials.

## Setup Modes

```text
Managed AutOps workflow
Existing workflow adapter
```

Both modes must expose the same dashboard contract.

## Credential Boundary

Dashboard/backend secrets:

```text
AUTOPS_APP_SESSION_SECRET
AUTOPS_DASHBOARD_API_KEY
AUTOPS_N8N_WEBHOOK_URL
AUTOPS_N8N_WEBHOOK_SECRET
AUTOPS_WORKFLOW_PROFILE
```

n8n secrets:

```text
OpenRouter API
Discord bot token / HTTP Header Auth
SSH server credential
Pinecone API
HuggingFace API
Router SSH credential
Google Drive OAuth, if ingestion is enabled
```

The browser should never see n8n URLs, workflow secrets, AI provider keys, Discord tokens, or SSH credentials.

For user-provided integration keys, see [[Credential and Integration Model]].

MVP rule:

```text
n8n owns runtime credentials
dashboard owns app auth and integration status metadata
```

## Connector Profile

```json
{
  "id": "autops-main-existing",
  "mode": "existing-workflow",
  "dashboardWebhookPath": "/webhook/autops-dashboard",
  "auth": {
    "type": "shared-header",
    "headerName": "x-autops-workflow-key"
  },
  "capabilities": {
    "command": true,
    "logs": true,
    "approveActionId": true,
    "denyActionId": true,
    "dashboardJson": true
  }
}
```

## Existing Workflow Strategy

For existing workflows:

1. Back up the current workflow.
2. Keep Discord behavior working.
3. Add dashboard webhook and secret verification.
4. Normalize dashboard and Discord payloads into the same input shape.
5. Add action-ID approval and persistent pending action state.
6. Add source-aware response routing.
7. Test existing Discord flow and new dashboard flow before switching traffic.

## Source Notes

Canonical formal doc: `docs/10-dashboard-workflow-compatibility.md`.
