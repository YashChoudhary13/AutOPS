# Dashboard Workflow Compatibility

This document defines how the AutOps dashboard should connect to n8n without being tied to one specific workflow export.

## Core Decision

The dashboard should not be built for one workflow ID, one Data Table ID, or one person's n8n credentials.

Instead:

```text
Dashboard UI
  -> AutOps API gateway
  -> Workflow connector profile
  -> n8n workflow webhook
  -> Unified input gateway inside n8n
```

The dashboard owns dashboard authentication. n8n owns workflow credentials such as OpenRouter, Pinecone, Discord, SSH, and router access.

For user-provided keys and integrations, see [Credential and Integration Model](11-credential-and-integration-model.md).

## Why This Matters

AutOps needs to support two real setup modes:

```text
Managed AutOps workflow
  A fresh or generated workflow package created by this repo.

Existing workflow adapter
  A teammate or client workflow that already works, then receives the AutOps dashboard webhook, action-ID approval, and source-aware response upgrades.
```

Both modes must satisfy the same dashboard contract.

## Credential Boundaries

### Dashboard / App Credentials

Stored only in the app backend or deployment secret store:

```text
AUTOPS_APP_SESSION_SECRET
AUTOPS_DASHBOARD_API_KEY
AUTOPS_N8N_WEBHOOK_URL
AUTOPS_N8N_WEBHOOK_SECRET
AUTOPS_WORKFLOW_PROFILE
```

The browser must not receive raw n8n webhook URLs, workflow secrets, OpenRouter keys, Discord bot tokens, SSH credentials, or Pinecone keys.

### n8n Credentials

Stored only in n8n:

```text
OpenRouter API
Discord bot token / HTTP Header Auth
SSH server credential
Pinecone API
HuggingFace API
MikroTik SSH credential
Google Drive OAuth, if ingestion is enabled
```

The dashboard does not need these keys. It calls the AutOps API gateway, and the API gateway calls n8n through one workflow webhook secret.

In a future multi-workspace version, the dashboard may own encrypted secret storage and provision workflow credentials from secret references. For the MVP, prefer n8n-owned runtime credentials plus dashboard-visible integration status.

## Workflow Connector Profile

The dashboard backend should load a connector profile like this:

```json
{
  "id": "autops-main-existing",
  "mode": "existing-workflow",
  "name": "Existing AutOps n8n",
  "baseUrl": "https://n8n.example.com",
  "dashboardWebhookPath": "/webhook/autops-dashboard",
  "auth": {
    "type": "shared-header",
    "headerName": "x-autops-workflow-key",
    "secretEnv": "AUTOPS_N8N_WEBHOOK_SECRET"
  },
  "capabilities": {
    "command": true,
    "diagnose": true,
    "logs": true,
    "approveActionId": true,
    "denyActionId": true,
    "discordReplies": true,
    "dashboardJson": true
  },
  "responseMode": "json",
  "requiresActionIds": true
}
```

This profile is app configuration, not frontend state.

## Dashboard Request Contract

All dashboard actions should become the normalized workflow event before reaching n8n:

```json
{
  "source": "dashboard",
  "user_id": "admin_01",
  "user_role": "admin",
  "sessionId": "dash_session_123",
  "channel_id": "dashboard",
  "chatInput": "!diagnose website",
  "command_type": "diagnose",
  "target": "website",
  "action_id": null,
  "request_id": "dash_123",
  "received_at": "2026-06-28T00:00:00.000Z"
}
```

The same shape can be produced from Discord:

```json
{
  "source": "discord",
  "user_id": "discord_user_id",
  "user_role": "admin",
  "sessionId": "discord_channel_id",
  "channel_id": "discord_channel_id",
  "chatInput": "!approve ACT-WEBSITE-START",
  "command_type": "approve",
  "target": null,
  "action_id": "ACT-WEBSITE-START",
  "request_id": "discord_message_id",
  "received_at": "2026-06-28T00:00:00.000Z"
}
```

## n8n Compatibility Requirements

An n8n workflow is dashboard-compatible when it has:

1. A dashboard webhook such as `POST /webhook/autops-dashboard`.
2. Secret verification before command routing.
3. A normalizer that produces the unified input shape.
4. Action-ID approval and denial support.
5. Deterministic command policy validation before SSH.
6. Source-aware responses:
   - `source = dashboard` returns structured JSON through the webhook response.
   - `source = discord` posts a Discord message.
7. Persistent action state for pending, approved, denied, executed, and failed actions.

## Existing Workflow Adapter Strategy

For an already-running workflow, do not replace the workflow first.

Use this migration path:

1. Export and back up the existing workflow.
2. Add or import an inactive dashboard-compatible copy.
3. Preserve the existing Discord webhook path and behavior.
4. Add a dashboard webhook path.
5. Merge Discord and dashboard inputs into the same normalized shape.
6. Add action-ID approval support and `pending_actions` updates.
7. Add source-aware response routing.
8. Test in inactive/manual mode.
9. Switch traffic only after existing Discord behavior and new dashboard behavior both pass.

This keeps existing clients working while the dashboard gains control-plane functionality.

## API Gateway Responsibilities

The AutOps API gateway should:

- Authenticate the dashboard user.
- Attach `user_id`, `user_role`, `sessionId`, and `request_id`.
- Validate command shape before n8n.
- Send only normalized requests to n8n.
- Include the workflow webhook secret server-side.
- Convert n8n output into stable dashboard JSON.
- Hide workflow IDs, Data Table IDs, webhook URLs, and credentials.
- Disable UI capabilities when the active workflow profile does not support them.

## Minimum Dashboard API Endpoints

```text
POST /api/autops/command
POST /api/autops/actions/:actionId/approve
POST /api/autops/actions/:actionId/deny
GET  /api/autops/actions
GET  /api/autops/health
```

The first three can call n8n immediately. The read endpoints can begin with mock/local state, then move to n8n Data Tables or a real database.

## Practical Next Step

Build the dashboard API gateway and n8n dashboard webhook as an adapter layer before expanding dashboard screens.

That means the next implementation unit should not be a new isolated workflow. It should be:

```text
Dashboard API connector
  + workflow connector profile
  + n8n dashboard webhook patch
  + source-aware response contract
```

Once this exists, the same dashboard can target either the generated AutOps workflow package or an upgraded existing workflow.
