# Data and API Contract

This document describes the target contract. The current n8n export only includes a `pending_actions` Data Table lookup.

## Core Types

```ts
type ServiceStatus = "up" | "down" | "degraded" | "unknown";
type IncidentStatus = "active" | "waiting_for_approval" | "resolved" | "ignored";
type Severity = "P1" | "P2" | "P3" | "P4";
type ActionStatus = "pending" | "approved" | "denied" | "executed" | "expired" | "failed";
type RiskLevel = "low" | "medium" | "high" | "critical";
type WorkflowMode = "managed-autops-workflow" | "existing-workflow";
type IntegrationType = "ai_provider" | "notification" | "infrastructure" | "knowledge" | "workflow";
type IntegrationStatus = "missing" | "connected" | "error" | "disabled";
```

## Workflow Connector Profile

The dashboard backend should connect to n8n through a workflow connector profile instead of hardcoding one workflow export.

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

Dashboard secrets and n8n credentials stay separate. The dashboard stores only its app/session secrets and n8n webhook connector secret. OpenRouter, Pinecone, Discord, SSH, router, and ingestion credentials stay inside n8n.

## Integration Profile

Each workspace should be able to bring its own keys. The dashboard can track connection metadata while raw secrets remain in n8n or an encrypted secret store.

```json
{
  "id": "int_ai_primary",
  "workspaceId": "ws_123",
  "type": "ai_provider",
  "provider": "openrouter",
  "label": "Primary OpenRouter",
  "status": "connected",
  "secretRef": "sec_openrouter_primary",
  "capabilities": ["diagnosis", "summarization"],
  "createdBy": "user_123",
  "updatedAt": "2026-06-28T00:00:00.000Z"
}
```

Secret reference example:

```json
{
  "id": "sec_openrouter_primary",
  "workspaceId": "ws_123",
  "provider": "openrouter",
  "purpose": "ai_provider",
  "storage": "n8n-credential",
  "externalCredentialName": "Workspace ws_123 OpenRouter",
  "maskedDisplay": "sk-or-...abcd",
  "status": "active"
}
```

Raw API keys, bot tokens, SSH keys, and webhook secrets must not be returned to the frontend.

## Target Tables

### services

Tracks known services and containers.

```text
id
name
container_name
image
url
internal_port
external_port
status
owner
severity
risk_level
dependencies
auto_fix_policy
healthcheck_url
last_checked_at
created_at
updated_at
```

### incidents

Tracks incident lifecycle.

```text
id
title
service_id
severity
status
detected_at
resolved_at
summary
root_cause
recommended_action_id
ai_confidence
created_by
updated_at
```

### incident_events

Tracks timeline events.

```text
id
incident_id
time
event_type
message
source
metadata_json
```

Event types:

```text
detected
diagnosed
proposed
approved
denied
executed
verified
resolved
memory_updated
info
```

### pending_actions

Tracks proposed modifying actions.

```text
id
incident_id
service_id
container
command
runbook_id
reason
risk_level
status
created_at
expires_at
approved_by
executed_at
result
verification_json
```

Current workflow limitation: existing approval matching uses `container`, not `id`.

Phase 1 generated draft requirement:

```text
id
action_id
service_id
container
command
reason
risk_level
status
created_at
detected_at
expires_at
approved_at
approved_by
denied_at
denied_by
executed_at
failed_at
result
audit_event_type
audit_actor
audit_source
audit_command
audit_result
last_audit_event
last_reply
updated_at
```

The generated drafts write audit-shaped fields into `pending_actions` until a dedicated `audit_events` table is added.

### runbooks

Defines executable operational procedures.

```text
id
name
description
risk_level
requires_approval
required_role
allowed_services
precheck
command_template
postcheck
rollback_strategy
created_at
updated_at
```

### audit_events

Tracks accountability.

```text
id
time
actor
source
event_type
service_id
incident_id
action_id
command
result
metadata_json
```

### ai_memory

Stores reviewed and searchable operational knowledge.

```text
id
type
title
content
service_id
incident_id
confidence
verified
source
created_by
created_at
updated_at
embedding_status
```

### deployments

Tracks deploy history and rollback status.

```text
id
service_id
repo
branch
commit_sha
image_tag
status
started_at
finished_at
started_by
result
rollback_action_id
```

### domains

Tracks service URL routing.

```text
id
service_id
domain
target_url
ssl_status
dns_status
last_checked_at
created_at
updated_at
```

### storage_assets

Tracks volumes, backups, NAS shares, and related storage resources.

```text
id
name
type
service_id
path
size
status
last_backup_at
retention_policy
created_at
updated_at
```

### integration_connections

Tracks workspace-owned integrations without storing raw secrets in ordinary app data.

```text
id
workspace_id
type
provider
label
status
secret_ref
capabilities_json
config_json
last_tested_at
created_by
created_at
updated_at
```

### secret_references

Tracks where a secret lives and how it can be safely displayed.

```text
id
workspace_id
provider
purpose
storage
external_credential_name
masked_display
status
created_by
created_at
rotated_at
revoked_at
```

This table must not contain raw secret values.

## Dashboard API Routes

All frontend calls should go through local API routes:

```text
/api/autops/*
```

Target route list:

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
POST /api/autops/runbooks/[runbookId]/request

GET   /api/autops/memory
POST  /api/autops/memory
PATCH /api/autops/memory/[memoryId]
POST  /api/autops/memory/search
POST  /api/autops/memory/[memoryId]/verify
POST  /api/autops/incidents/[incidentId]/save-memory

GET  /api/autops/deployments
POST /api/autops/deployments
POST /api/autops/deployments/[deploymentId]/rollback

GET  /api/autops/domains
POST /api/autops/domains/assign
POST /api/autops/domains/[domainId]/renew-ssl

GET  /api/autops/storage
POST /api/autops/storage/backup
POST /api/autops/storage/restore

GET  /api/autops/network
POST /api/autops/network/router-command

GET  /api/autops/audit
```

## Command Request

```json
{
  "source": "dashboard",
  "commandType": "diagnose",
  "target": "website",
  "chatInput": "!diagnose website",
  "requestId": "dash_123"
}
```

## Diagnosis Response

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

## Error Response

```json
{
  "ok": false,
  "error": {
    "code": "ACTION_NOT_FOUND",
    "message": "No pending action exists for ACT-1001."
  }
}
```

## API Gateway Responsibilities

- Verify authentication.
- Attach `user_id`, `user_role`, and `request_id`.
- Reject unsupported commands early.
- Avoid exposing secrets or raw n8n URLs.
- Convert UI payloads into n8n-compatible payloads.
- Convert n8n output into stable frontend JSON.
- Log audit-worthy actions.
