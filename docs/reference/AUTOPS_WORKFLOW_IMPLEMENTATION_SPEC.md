# AutOps n8n Workflow Implementation Spec

## 1. Objective

This document defines what the n8n workflow/backend team needs to implement so the AutOps website dashboard can work as a real DevOps control plane.

The current workflow already has Discord input, AI Agent, Pinecone retrieval, HTTP checks, SSH execution, MikroTik router tool, and approval/log command handling. The goal is to extend it into a safe, structured backend for a production-style dashboard.

---

## 2. Required New Input Layer

### 2.1 Add Dashboard Webhook

Create a new n8n webhook:

```text
POST /webhook/autops-dashboard
```

Expected payload:

```json
{
  "source": "dashboard",
  "user_id": "admin_01",
  "user_role": "admin",
  "chatInput": "!diagnose website",
  "command_type": "diagnose",
  "target": "website",
  "action_id": null,
  "request_id": "dash_123"
}
```

Normalize it into the same internal shape used by Discord:

```json
{
  "chatInput": "!diagnose website",
  "channel_id": "dashboard",
  "sessionId": "admin_01",
  "source": "dashboard",
  "user_id": "admin_01",
  "user_role": "admin",
  "command_type": "diagnose",
  "target": "website",
  "action_id": null,
  "request_id": "dash_123"
}
```

Then connect it into the existing Command Router path.

---

## 3. Unified Input Gateway

Both Discord and dashboard should pass through one unified gateway.

```text
Discord Webhook -> Normalize Discord -> Unified Input Gateway
Dashboard Webhook -> Normalize Dashboard -> Unified Input Gateway
Chat Trigger -> Normalize Chat -> Unified Input Gateway
```

The gateway should add:

- `source`
- `user_id`
- `user_role`
- `sessionId`
- `channel_id`
- `request_id`
- `received_at`

---

## 4. Command Router Upgrade

Current commands:

- `!approve <container>`
- `!deny <container>`
- `!logs <container>`

New commands should support:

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

Important change:

Approvals should use `action_id`, not container name.

Bad:

```text
!approve website
```

Good:

```text
!approve ACT-1001
```

---

## 5. Data Tables Required

### 5.1 services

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

### 5.2 incidents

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

### 5.3 incident_events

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

### 5.4 pending_actions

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

Statuses:

```text
pending
approved
denied
executed
expired
failed
```

### 5.5 runbooks

```text
id
name
description
risk_level
requires_approval
required_role
command_template
allowed_services
precheck_command
postcheck_type
rollback_strategy
created_at
updated_at
```

### 5.6 audit_events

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

### 5.7 ai_memory

```text
id
type
scope
service_id
incident_id
title
content
confidence
verified
source
created_by
created_at
updated_at
archived
embedding_status
```

Memory types:

```text
service_profile
known_issue
past_fix
architecture_fact
runbook_result
deployment_note
user_preference
risk_rule
maintenance_window
false_positive
log_pattern
```

### 5.8 deployments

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
logs
verification_json
rollback_target
```

### 5.9 domains

```text
id
domain
subdomain
service_id
target_port
proxy_type
ssl_status
dns_status
last_checked_at
created_at
updated_at
```

### 5.10 storage_assets

```text
id
name
type
mount_path
size_total
size_used
status
backup_enabled
last_backup_at
created_at
updated_at
```

---

## 6. Safe Command Policy Engine

Before any SSH command executes, it must pass through a deterministic validator.

### 6.1 Allowed read-only commands

```text
docker ps
docker logs <container> --tail <number>
docker inspect <container>
docker stats --no-stream
df -h
free -m
uptime
lsblk
mount
systemctl status <allowed_service>
curl -I <allowed_url>
```

### 6.2 Approval-required commands

```text
docker restart <container>
docker compose pull <service>
docker compose up -d <service>
git pull
systemctl restart <allowed_service>
certbot renew
```

### 6.3 High-risk commands

These require owner approval and strong confirmation:

```text
docker rm
docker system prune
docker volume rm
rm
chmod
chown
iptables
ufw
router configuration changes
database restart
backup restore
secret rotation
```

### 6.4 Blocked by default

```text
rm -rf /
curl | bash
wget | bash
mkfs
shutdown
reboot
useradd
passwd
visudo
unknown shell scripts
unvalidated docker exec
```

---

## 7. Runbook Execution Flow

All modifying actions should execute through runbooks.

```text
AI proposes action
  -> Policy Engine validates
  -> Create pending_action
  -> Notify dashboard and Discord
  -> Human approves
  -> Execute runbook
  -> Post-check verification
  -> Update incident
  -> Write audit event
  -> Optionally create memory
```

---

## 8. Diagnosis Flow

For `!diagnose <service>`:

1. Load service profile from `services` table.
2. Retrieve related AI memory from `ai_memory` and Pinecone.
3. Check HTTP health.
4. Check Docker status.
5. Fetch recent logs.
6. Check CPU, memory, disk.
7. Check dependencies.
8. Ask AI to summarize diagnosis.
9. Create or update incident if needed.
10. Propose runbook action if appropriate.
11. Return structured JSON to dashboard.
12. Send Discord message if severity requires alerting.

Expected dashboard response:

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

---

## 9. Approval Flow

For `!approve <action_id>`:

1. Look up `pending_actions` by ID.
2. Check status is `pending`.
3. Check not expired.
4. Check user role is allowed.
5. Validate command again through Policy Engine.
6. Execute runbook.
7. Store command output.
8. Run post-check.
9. Update action status.
10. Update incident status.
11. Write audit event.
12. Respond to dashboard.
13. Notify Discord.

---

## 10. Auto-Verification

Every approved fix must verify success.

Examples:

- Restart web service -> HTTP check returns 200.
- Restart worker -> container is running and logs show no new error.
- Renew SSL -> certificate expiry date updated.
- Assign URL -> DNS and HTTP check pass.
- Deploy -> new version responds successfully.

Verification result should be saved as JSON.

---

## 11. AI Memory System

### 11.1 Purpose

AI memory allows AutOps to learn from previous incidents, service-specific quirks, deployment history, and human decisions.

This makes future recommendations more accurate and less repetitive.

### 11.2 Memory Retrieval

Before every diagnosis, retrieve:

- Service profile memory.
- Known issues for that service.
- Recent incidents for that service.
- Similar log patterns.
- Past fixes that worked.
- Risk rules.
- User preferences.

### 11.3 Memory Creation

Memory should be created from:

- Resolved incidents.
- Manual notes.
- Repeated log patterns.
- Failed fixes.
- Successful runbook outcomes.
- Deployment notes.

### 11.4 Memory Review

Do not blindly trust AI-generated memory.

Each memory item should have:

- `verified: true/false`
- `confidence`
- `source`
- `created_by`

High-risk memory should require human verification.

### 11.5 Pinecone Sync

For semantic retrieval, sync selected `ai_memory` rows into Pinecone.

Suggested process:

```text
New memory created
  -> embed content
  -> upsert to Pinecone
  -> store embedding_status = synced
```

---

## 12. API Endpoints Needed by Frontend

The website will call local Next.js API routes. Those routes will proxy to n8n or read from database.

### Dashboard overview

```text
GET /api/autops/overview
```

### Command

```text
POST /api/autops/command
```

### Services

```text
GET /api/autops/services
GET /api/autops/services/:serviceId
GET /api/autops/services/:serviceId/logs
```

### Incidents

```text
GET /api/autops/incidents
GET /api/autops/incidents/:incidentId
```

### Actions

```text
GET /api/autops/actions
POST /api/autops/actions/:actionId/approve
POST /api/autops/actions/:actionId/deny
```

### Runbooks

```text
GET /api/autops/runbooks
POST /api/autops/runbooks/:runbookId/request
```

### Memory

```text
GET /api/autops/memory
POST /api/autops/memory
PATCH /api/autops/memory/:memoryId
POST /api/autops/memory/search
POST /api/autops/memory/:memoryId/verify
POST /api/autops/incidents/:incidentId/save-memory
```

### Deployments

```text
GET /api/autops/deployments
POST /api/autops/deployments
POST /api/autops/deployments/:deploymentId/rollback
```

### Domains

```text
GET /api/autops/domains
POST /api/autops/domains/assign
POST /api/autops/domains/:domainId/renew-ssl
```

### Storage / NAS

```text
GET /api/autops/storage
POST /api/autops/storage/backup
POST /api/autops/storage/restore
```

### Network

```text
GET /api/autops/network
POST /api/autops/network/router-command
```

### Audit

```text
GET /api/autops/audit
```

---

## 13. Discord Sync

Dashboard actions should optionally notify Discord.

Examples:

- New P1 incident.
- Approval requested.
- Action approved.
- Action executed.
- Verification passed or failed.
- Deployment started/completed/failed.

Discord messages should include action buttons later if possible.

---

## 14. Security Requirements

Must implement:

- Dashboard authentication.
- Role-based access.
- Webhook secret verification.
- Command allowlist.
- Container allowlist.
- Action expiry.
- Audit logs.
- Mask secrets.
- No raw arbitrary SSH from frontend.
- No destructive command directly from AI.
- Router commands require explicit request and high-trust role.

---

## 15. MVP Backend Build Order

1. Add dashboard webhook.
2. Normalize dashboard input.
3. Upgrade Command Router.
4. Store pending actions properly.
5. Use action IDs for approvals.
6. Add services table.
7. Add incidents table.
8. Add incident events table.
9. Add audit events table.
10. Add policy validator.
11. Add runbook executor.
12. Add auto-verification.
13. Add AI memory table.
14. Sync memory to Pinecone.
15. Add deployments/domains/storage/network modules.

