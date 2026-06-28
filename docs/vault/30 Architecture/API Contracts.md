---
Status: Active
Source Docs:
  - docs/04-data-and-api-contract.md
  - docs/02-target-architecture.md
Last Updated: 2026-06-27
---

# API Contracts

## Dashboard To Backend / n8n Calls

All browser calls should go through:

```text
/api/autops/*
```

The frontend must not call n8n directly.

The backend should call n8n through a workflow connector profile, not a hardcoded workflow ID or Data Table ID. See [[Dashboard Workflow Compatibility]].

## Workflow Connector Profile

```json
{
  "id": "autops-main-existing",
  "mode": "existing-workflow",
  "baseUrl": "https://n8n.example.com",
  "dashboardWebhookPath": "/webhook/autops-dashboard",
  "auth": {
    "type": "shared-header",
    "headerName": "x-autops-workflow-key",
    "secretEnv": "AUTOPS_N8N_WEBHOOK_SECRET"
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

OpenRouter, Discord, SSH, Pinecone, HuggingFace, and router credentials remain inside n8n. Dashboard/app credentials remain in the app backend.

## Integration Profile

See [[Credential and Integration Model]].

```json
{
  "id": "int_ai_primary",
  "workspaceId": "ws_123",
  "type": "ai_provider",
  "provider": "openrouter",
  "label": "Primary OpenRouter",
  "status": "connected",
  "secretRef": "sec_openrouter_primary",
  "capabilities": ["diagnosis", "summarization"]
}
```

The frontend may receive labels, statuses, capability flags, and masked displays. It must not receive raw API keys, bot tokens, SSH keys, n8n webhook secrets, or provider credentials.

## Dashboard Routes

```text
GET  /api/autops/overview
POST /api/autops/command
GET  /api/autops/services
GET  /api/autops/services/[serviceId]
GET  /api/autops/services/[serviceId]/logs
GET  /api/autops/incidents
GET  /api/autops/incidents/[incidentId]
GET  /api/autops/actions
POST /api/autops/actions/[actionId]/approve
POST /api/autops/actions/[actionId]/deny
GET  /api/autops/runbooks
GET  /api/autops/memory
POST /api/autops/memory
POST /api/autops/memory/search
GET  /api/autops/deployments
GET  /api/autops/domains
GET  /api/autops/storage
GET  /api/autops/network
GET  /api/autops/audit
```

## Command Request Schema

```json
{
  "source": "dashboard",
  "commandType": "diagnose",
  "target": "website",
  "chatInput": "!diagnose website",
  "requestId": "dash_123"
}
```

## Command Response Schema

```json
{
  "ok": true,
  "type": "diagnosis",
  "service": "website",
  "status": "down",
  "summary": "Website is returning HTTP 502.",
  "checks": {
    "http": "failed",
    "docker": "running",
    "logs": "upstream connection refused",
    "disk": "normal",
    "memory": "normal"
  },
  "recommendedAction": {
    "actionId": "ACT-1001",
    "label": "Restart website container",
    "command": "docker restart website",
    "risk": "medium",
    "requiresApproval": true
  },
  "incidentId": "INC-1001"
}
```

## Workflow Status Schema

Suggested:

```json
{
  "ok": true,
  "requestId": "dash_123",
  "status": "checking",
  "steps": [
    {
      "name": "Checking HTTP",
      "status": "complete",
      "durationMs": 320
    }
  ]
}
```

## Logs Schema

Suggested:

```json
{
  "ok": true,
  "serviceId": "website",
  "container": "website",
  "lines": 100,
  "entries": [
    {
      "time": "2026-06-27T00:00:00.000Z",
      "level": "error",
      "message": "upstream connection refused"
    }
  ]
}
```

## Approval Schema

```json
{
  "id": "ACT-1001",
  "incidentId": "INC-1001",
  "serviceId": "website",
  "container": "website",
  "command": "docker restart website",
  "reason": "Public URL is failing and logs indicate refused upstream connection.",
  "riskLevel": "medium",
  "status": "pending",
  "createdAt": "2026-06-27T00:00:00.000Z",
  "expiresAt": "2026-06-27T00:15:00.000Z"
}
```

## Memory Entry Schema

```json
{
  "id": "MEM-1001",
  "type": "known_issue",
  "title": "Website may need restart after deploy",
  "content": "Verify HTTP and logs before requesting restart.",
  "serviceId": "website",
  "confidence": 0.82,
  "verified": false,
  "source": "incident"
}
```

## Error Format

```json
{
  "ok": false,
  "error": {
    "code": "ACTION_NOT_FOUND",
    "message": "No pending action exists for ACT-1001."
  }
}
```

## Webhook Event Format

Internal normalized shape:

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

## API Gateway Responsibilities

- Verify authentication.
- Attach user and role context.
- Reject unsupported commands early.
- Avoid exposing secrets or raw n8n URLs.
- Convert UI payloads into n8n-compatible payloads.
- Convert n8n output into stable frontend JSON.
- Log audit-worthy actions.

## Source Notes

Most schemas are from `04-data-and-api-contract.md`. Workflow and logs schemas are suggested next-step shapes derived from the same contract.
