# Claude Prompt for Building the AutOps Website Dashboard

Use this prompt with Claude Code or another coding agent.

---

You are building the frontend dashboard for AutOps, an AI-powered DevOps command center.

AutOps already has an n8n backend workflow that can receive Discord messages, run an AI DevOps agent, retrieve knowledge from Pinecone, check website health, run SSH commands on a Docker server, access a MikroTik router tool, and handle approval/log commands.

The goal is to build a beautiful, production-grade dashboard that makes DevOps feel simple, interesting, safe, and one-click actionable.

## Tech Stack

Use:

- Next.js 15 with App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- lucide-react icons
- React Server Components where useful
- Client components for interactive controls

Do not directly call n8n from the browser.

The browser must call local API routes under:

```text
/api/autops/*
```

These local API routes should initially return realistic mock data, with clean TODO comments showing where they will later proxy to the n8n dashboard webhook.

The future n8n webhook will be:

```text
POST https://n8n.autops.online/webhook/autops-dashboard
```

## Product Vision

Build AutOps as a mission-control dashboard for Docker/server operations.

It should help users:

- See server health.
- See all services and containers.
- Diagnose incidents.
- View logs.
- Approve or deny AI-recommended fixes.
- Deploy services.
- Assign URLs/domains.
- Manage storage, backups, and NAS.
- View network/router status.
- Manage runbooks.
- Maintain AI memory so the agent learns from past incidents.
- View audit history.

## Design Direction

Create a dark, modern DevOps/SRE dashboard.

It should feel like:

- Datadog meets Linear meets Raycast command palette.
- Clean, sharp, premium, responsive.
- Not a boring admin panel.
- Not overloaded with fake charts.
- Every section should be functional and actionable.

Use:

- Cards
- Tables
- Badges
- Timelines
- Drawers or modals
- Command palette
- Risk indicators
- Status indicators
- Loading states
- Empty states
- Error states

Core UX principle:

```text
Every screen should answer: What is broken? Why? What can I safely do next?
```

## Pages to Build

### 1. Overview Page

Route:

```text
/
```

Show:

- Server health card
- CPU, memory, disk, uptime
- Service status cards
- Active incidents
- Pending approvals
- Recent deployments
- Recent audit events
- AI recommendation panel
- Global command palette

Actions:

- Diagnose all
- Open incident
- Approve/deny action
- Ask AutOps

---

### 2. Services Page

Route:

```text
/services
```

Show all services with:

- Name
- Container
- URL
- Status
- Response time
- Last checked
- Restart count
- Image tag
- Owner
- Dependencies

Actions per service:

- Diagnose
- Logs
- Request restart
- Deploy
- Rollback
- Assign URL
- Open detail

---

### 3. Service Detail Page

Route:

```text
/services/[serviceId]
```

Show:

- Health summary
- HTTP check
- Docker status
- CPU/memory usage
- Recent logs
- Dependencies
- Recent incidents
- Recent deployments
- Available runbooks
- AI memory related to this service

Actions:

- Diagnose
- Fetch logs
- Summarize logs
- Request restart
- Deploy new version
- Rollback
- Assign URL
- Add memory note

---

### 4. Incidents Page

Route:

```text
/incidents
```

Show:

- Active incidents
- Waiting for approval
- Resolved incidents
- Severity filters
- Service filters

Each incident card should include:

- Incident ID
- Title
- Service
- Severity
- Status
- Detected time
- Summary
- Recommended action

---

### 5. Incident Detail Page

Route:

```text
/incidents/[incidentId]
```

Show:

- Severity and status
- Affected service
- Timeline
- AI diagnosis
- Root cause
- Logs summary
- Recommended action
- Approval controls if pending
- Post-fix verification
- Lessons learned
- Save to memory button

Timeline should show:

```text
Detected -> Diagnosed -> Proposed -> Approved -> Executed -> Verified -> Resolved -> Memory Updated
```

---

### 6. Approvals Page

Route:

```text
/approvals
```

Show pending actions with:

- Action ID
- Service
- Container
- Command
- Risk level
- Reason
- AI confidence
- Expiry time
- Required role
- Linked incident

Actions:

- Approve
- Deny
- Show logs first
- Run diagnostics first

Approvals must use `actionId`, not just container names.

---

### 7. Logs Page

Route:

```text
/logs
```

Show:

- Service/container selector
- Line count selector
- Logs output
- Search logs
- Error/warning highlighting
- AI summarize logs button
- Create incident from logs button
- Save log pattern to memory button

---

### 8. Deployments Page

Route:

```text
/deployments
```

Show:

- Services available for deployment
- Current version
- Branch selector
- Environment selector
- Deployment history
- Build/deploy logs
- Deployment status
- Rollback button

Actions:

- Deploy selected branch
- Rollback previous version
- Verify deployment

---

### 9. Domains Page

Route:

```text
/domains
```

Show:

- Domains and subdomains
- Assigned services
- Reverse proxy route
- SSL status
- DNS status
- Last checked

Actions:

- Assign URL to service
- Check DNS
- Renew SSL
- Preview proxy config

---

### 10. Storage / NAS Page

Route:

```text
/storage
```

Show:

- Disk usage
- Docker volumes
- Mounted drives
- NAS shares
- SMB/NFS status
- Backup jobs
- Last backup time
- Restore points

Actions:

- Backup now
- Verify backup
- Restore with approval
- Check NAS status
- Mount/unmount with approval

---

### 11. Network Page

Route:

```text
/network
```

Show:

- Public IP
- Local IPs
- Open ports
- Firewall summary
- Reverse proxy status
- Tailscale/VPN status
- MikroTik router status
- Port forwarding table

Actions:

- Check network status
- Check router status
- Request router command with high-trust approval

---

### 12. Runbooks Page

Route:

```text
/runbooks
```

Show safe automation runbooks:

- Restart container
- Show logs
- Inspect container
- Health check URL
- Pull latest image
- Docker compose up
- Backup volume
- Restore backup
- Assign URL
- Renew SSL
- Check router status

Each runbook should show:

- Description
- Risk level
- Approval requirement
- Required role
- Allowed services
- Pre-check
- Post-check
- Rollback strategy

---

### 13. AI Memory Page

Route:

```text
/memory
```

This is a key product feature.

AutOps should maintain memory like modern AI agent IDEs, but for DevOps operations.

Show memory items grouped by:

- Service profiles
- Known issues
- Past fixes
- Architecture facts
- Deployment notes
- User preferences
- Risk rules
- Maintenance windows
- False positives
- Log patterns

Each memory item should show:

- Title
- Content
- Linked service
- Source incident
- Confidence
- Verified/unverified
- Created by
- Last updated

Actions:

- Add memory
- Edit memory
- Archive memory
- Verify memory
- Search memory
- Save incident lesson to memory

Example memory item:

```text
If api-server returns 502 after Postgres restart, wait 45 seconds before restarting API. This usually self-recovers.
```

---

### 14. Audit Page

Route:

```text
/audit
```

Show all important actions:

- Incident detected
- Diagnosis requested
- AI proposed fix
- Approval requested
- Action approved
- Action denied
- Command executed
- Verification passed/failed
- Memory created
- Deployment started/completed/failed

Use a clean audit table with filters.

---

### 15. Settings Page

Route:

```text
/settings
```

Show:

- Discord integration status
- Webhook status
- User roles
- Approval policies
- AI settings
- Memory settings
- Alert settings
- Server inventory
- Secrets status without showing secret values

## Components to Create

Create reusable components:

- AppShell
- Sidebar
- Topbar
- CommandPalette
- ServerHealthCard
- ServiceStatusCard
- IncidentCard
- IncidentTimeline
- ApprovalCard
- LogsViewer
- RunbookCard
- AuditTable
- AIRecommendationPanel
- DependencyGraph
- DeploymentCard
- DomainRouteCard
- StorageCard
- MemoryCard
- MetricCard
- StatusBadge
- RiskBadge
- EmptyState
- ErrorState
- LoadingState

## TypeScript Types

Create a shared file:

```text
/lib/autops/types.ts
```

Use these types:

```ts
type ServiceStatus = "up" | "down" | "degraded" | "unknown";
type IncidentStatus = "active" | "waiting_for_approval" | "resolved" | "ignored";
type Severity = "P1" | "P2" | "P3" | "P4";
type ActionStatus = "pending" | "approved" | "denied" | "executed" | "expired" | "failed";
type RiskLevel = "low" | "medium" | "high" | "critical";

type MemoryType =
  | "service_profile"
  | "known_issue"
  | "past_fix"
  | "architecture_fact"
  | "runbook_result"
  | "deployment_note"
  | "user_preference"
  | "risk_rule"
  | "maintenance_window"
  | "false_positive"
  | "log_pattern";

interface ServerHealth {
  name: string;
  ip: string;
  status: "healthy" | "warning" | "critical";
  cpu: number;
  memory: number;
  disk: number;
  networkInMbps?: number;
  networkOutMbps?: number;
  uptime: string;
}

interface Service {
  id: string;
  name: string;
  container: string;
  image?: string;
  url?: string;
  internalPort?: number;
  externalPort?: number;
  status: ServiceStatus;
  responseTimeMs?: number;
  restartCount?: number;
  lastCheckedAt: string;
  dependencies: string[];
  owner?: string;
  riskLevel?: RiskLevel;
}

interface Incident {
  id: string;
  title: string;
  serviceId: string;
  serviceName: string;
  severity: Severity;
  status: IncidentStatus;
  detectedAt: string;
  resolvedAt?: string;
  summary: string;
  rootCause?: string;
  recommendedActionId?: string;
  aiConfidence?: number;
  timeline: IncidentTimelineEvent[];
}

interface IncidentTimelineEvent {
  id: string;
  time: string;
  event: string;
  type: "detected" | "diagnosed" | "proposed" | "approved" | "denied" | "executed" | "verified" | "resolved" | "memory_updated" | "info";
}

interface PendingAction {
  id: string;
  incidentId?: string;
  serviceId: string;
  serviceName: string;
  container: string;
  command: string;
  reason: string;
  risk: RiskLevel;
  status: ActionStatus;
  createdAt: string;
  expiresAt: string;
  approvedBy?: string;
  aiConfidence?: number;
}

interface Runbook {
  id: string;
  name: string;
  description: string;
  risk: RiskLevel;
  requiresApproval: boolean;
  requiredRole: string;
  allowedServices: string[];
  precheck?: string;
  postcheck?: string;
  rollbackStrategy?: string;
}

interface MemoryItem {
  id: string;
  type: MemoryType;
  title: string;
  content: string;
  serviceId?: string;
  incidentId?: string;
  confidence: number;
  verified: boolean;
  source: "manual" | "incident" | "ai" | "deployment" | "log_pattern";
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

interface Deployment {
  id: string;
  serviceId: string;
  serviceName: string;
  repo: string;
  branch: string;
  commitSha?: string;
  imageTag?: string;
  status: "pending" | "building" | "deploying" | "verifying" | "success" | "failed" | "rolled_back";
  startedAt: string;
  finishedAt?: string;
  startedBy: string;
}

interface AuditEvent {
  id: string;
  time: string;
  actor: string;
  source: "dashboard" | "discord" | "autops" | "system";
  eventType: string;
  serviceId?: string;
  incidentId?: string;
  actionId?: string;
  command?: string;
  result?: string;
}
```

## API Routes to Implement with Mock Data

Implement these Next.js API routes:

```text
GET /api/autops/overview
POST /api/autops/command
GET /api/autops/services
GET /api/autops/services/[serviceId]
GET /api/autops/services/[serviceId]/logs
GET /api/autops/incidents
GET /api/autops/incidents/[incidentId]
GET /api/autops/actions
POST /api/autops/actions/[actionId]/approve
POST /api/autops/actions/[actionId]/deny
GET /api/autops/runbooks
GET /api/autops/memory
POST /api/autops/memory
POST /api/autops/memory/search
POST /api/autops/memory/[memoryId]/verify
GET /api/autops/deployments
POST /api/autops/deployments
POST /api/autops/deployments/[deploymentId]/rollback
GET /api/autops/domains
POST /api/autops/domains/assign
GET /api/autops/storage
POST /api/autops/storage/backup
GET /api/autops/network
GET /api/autops/audit
```

## Important API Behavior

### Diagnose button

Calls:

```text
POST /api/autops/command
```

Payload:

```json
{
  "source": "dashboard",
  "commandType": "diagnose",
  "target": "website",
  "chatInput": "!diagnose website"
}
```

### Logs button

Calls:

```text
GET /api/autops/services/[serviceId]/logs?lines=100
```

### Approve button

Calls:

```text
POST /api/autops/actions/[actionId]/approve
```

### Deny button

Calls:

```text
POST /api/autops/actions/[actionId]/deny
```

### Request restart button

Calls:

```text
POST /api/autops/command
```

Payload:

```json
{
  "source": "dashboard",
  "commandType": "restart_request",
  "target": "website",
  "chatInput": "request restart website"
}
```

### Add memory

Calls:

```text
POST /api/autops/memory
```

Payload:

```json
{
  "type": "known_issue",
  "serviceId": "api-server",
  "title": "API slow after Postgres restart",
  "content": "Wait 45 seconds before restarting API after Postgres restart because it often self-recovers.",
  "source": "manual"
}
```

## Mock Data Requirements

Create realistic mock data for:

- Server health
- 6-8 services
- 2 active incidents
- 3 pending actions
- 10 audit events
- 5 runbooks
- 6 memory items
- 3 deployments
- 4 domain routes
- 3 storage/NAS assets

Use realistic service names such as:

- Website
- API Server
- PostgreSQL
- Redis
- n8n
- Grafana
- Worker
- Reverse Proxy

## Quality Requirements

- Must be responsive.
- Must have loading states.
- Must have error states.
- Must have empty states.
- Must use strong TypeScript typing.
- Must avoid exposing secrets.
- Must not use random fake charts with no purpose.
- Must look polished enough for a hackathon demo.
- Must be easy to later wire to real n8n workflows.

## Final Deliverable

Create the complete Next.js app with all pages, components, API routes, mock data, and clean styling.

Make sure the homepage immediately communicates:

```text
AutOps is an AI DevOps command center that detects incidents, explains root cause, recommends safe fixes, gets approval, executes runbooks, verifies recovery, and remembers what it learned.
```
