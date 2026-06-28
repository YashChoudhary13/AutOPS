# Target Architecture

## Architecture Goal

AutOps should become a dashboard-first DevOps command center backed by n8n workflows, deterministic safety checks, and AI-assisted diagnosis.

The browser should never call n8n directly. All dashboard traffic should go through local application APIs that can authenticate users, validate payloads, shape responses, mask sensitive data, and protect n8n webhook URLs.

## High-Level Flow

```text
Browser Dashboard
  -> Next.js app and API routes
  -> AutOps API gateway
  -> Integration and credential profile
  -> Workflow connector profile
  -> n8n dashboard webhook
  -> Unified input gateway
  -> Command router
  -> Policy engine
  -> AI diagnosis / runbooks / tools
  -> Database, memory, Discord, dashboard response
```

## Runtime Surfaces

### Dashboard

Primary human control plane.

Responsibilities:

- Display current system state.
- Present incidents, actions, logs, services, deployments, domains, storage, network, runbooks, memory, and audit events.
- Collect operator intent through buttons and command palette.
- Send all actions through `/api/autops/*`.
- Show pending actions before anything modifying executes.

### Discord

Fast alerting and mobile-response surface.

Responsibilities:

- Receive incident notifications.
- Accept quick commands such as `!status`, `!diagnose`, `!logs`, `!approve`, and `!deny`.
- Mirror important dashboard actions and outcomes.

### Next.js API Gateway

Browser-safe boundary.

Responsibilities:

- Authenticate dashboard users.
- Enforce role and session context.
- Verify request shape.
- Proxy permitted commands to n8n through a workflow connector profile.
- Return typed JSON responses to the frontend.
- Hide n8n webhook URLs and credentials.
- Optionally read dashboard data from a database once one exists.

The API gateway should not hardcode one workflow ID, one Data Table ID, or one person's n8n credentials. It should load a workflow connector profile so the same dashboard can target either a generated AutOps workflow package or an upgraded existing n8n workflow. See [Dashboard Workflow Compatibility](10-dashboard-workflow-compatibility.md).

The gateway should also understand integration profiles so different users or workspaces can bring their own AI provider, notification, SSH, and knowledge-store credentials. See [Credential and Integration Model](11-credential-and-integration-model.md).

### n8n Backend

Workflow orchestration layer.

Responsibilities:

- Normalize Discord, dashboard, and chat inputs.
- Route commands.
- Call AI Agent for diagnosis and summarization.
- Execute read-only checks.
- Create pending actions for modifying operations.
- Execute approved runbooks.
- Run post-action verification.
- Write incident, action, audit, and memory records.
- Notify Discord.

For dashboard compatibility, n8n should expose a dashboard webhook, verify a shared workflow secret, normalize dashboard and Discord payloads into the same input shape, and return source-aware responses. Dashboard-originated calls should receive structured JSON; Discord-originated calls should continue posting Discord messages.

### AI Agent

Reasoning and summarization layer.

Responsibilities:

- Diagnose symptoms using service profiles, memory, logs, health checks, and tool output.
- Explain likely cause and next safe step.
- Propose actions rather than directly modifying infrastructure.
- Produce structured outputs that the workflow can validate.

The AI must not be the final authority for safety. Deterministic workflow code should validate commands, roles, targets, and risk.

## Unified Input Shape

All inputs should be normalized into one internal shape:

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

For Discord, `channel_id` should be the Discord channel and `source` should be `discord`. For dashboard, `channel_id` can be `dashboard` or a dashboard session identifier.

## Command Routing Model

Target commands:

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

Key upgrade: approvals must use action IDs.

Bad:

```text
!approve website
```

Good:

```text
!approve ACT-1001
```

## Safety Boundary

Every operation should be classified before execution:

- Safe/read-only: can execute after target allowlist validation.
- Medium-risk: create pending action and require approval.
- High-risk: require owner-level approval and stronger confirmation.
- Blocked: never execute from AutOps.

The policy engine should be deterministic code, not a model instruction.

## Target Incident Lifecycle

```text
Detection
  -> Diagnosis
  -> Recommended action
  -> Pending action
  -> Human approval or denial
  -> Runbook execution
  -> Auto-verification
  -> Incident resolution or escalation
  -> Audit event
  -> Optional memory creation
```

## Data Boundary

The current workflow has only a pending action table. The target architecture needs durable storage for:

- Services
- Incidents
- Incident events
- Pending actions
- Runbooks
- Audit events
- AI memory
- Deployments
- Domains
- Storage assets
- Integration connections
- Secret references

These tables are detailed in [Data and API Contract](04-data-and-api-contract.md).
