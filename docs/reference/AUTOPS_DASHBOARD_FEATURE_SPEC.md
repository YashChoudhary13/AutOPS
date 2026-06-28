# AutOps Dashboard Feature Spec

## 1. Product Vision

AutOps is an AI-powered DevOps command center for small teams, indie builders, hackathon teams, and startup operators who need production-style operations without a full SRE team.

The dashboard should make DevOps feel simple, visual, safe, and satisfying:

- See everything running on the server.
- Understand what is broken.
- Ask the AI to diagnose issues.
- Approve safe fixes with one click.
- Deploy apps.
- Assign URLs and domains.
- Manage Docker containers, logs, volumes, backups, NAS, and network basics.
- Maintain operational memory so the AI gets smarter after every incident.

Discord remains the alerting and quick-response surface. The website dashboard becomes the main control plane.

---

## 2. Current Workflow Context

The existing n8n workflow already includes:

- Discord webhook input.
- AI Agent for DevOps diagnosis.
- Pinecone Vector Store for knowledge retrieval.
- HTTP Request Tool for website checks.
- SSH tool for Docker/server commands.
- MikroTik Router tool.
- `!approve`, `!deny`, and `!logs` command routing.
- Pending action lookup through a Data Table.

The dashboard should connect to this workflow through a new dashboard webhook and API gateway, not directly expose n8n to the browser.

---

## 3. Dashboard Architecture

Recommended architecture:

```text
Browser Dashboard
  -> Next.js API Routes
  -> n8n Dashboard Webhook
  -> Command Router
  -> AI Diagnosis / Runbook / SSH / HTTP / Router Tools
  -> Database / Memory / Discord / Dashboard Response
```

The frontend should never call n8n directly from the browser.

### Main Integration Rule

All dashboard actions should go through local API routes:

```text
/api/autops/*
```

The API routes proxy to:

```text
POST https://n8n.autops.online/webhook/autops-dashboard
```

---

## 4. Core Dashboard Pages

### 4.1 Overview Page

Route:

```text
/
```

Purpose: The DevOps home screen.

Must show:

- Server health summary.
- CPU, memory, disk, network, uptime.
- Service status cards.
- Active incidents.
- Pending approvals.
- Recent deployments.
- Recent audit events.
- Current AI recommendation.
- Global command palette.

Important interactions:

- Diagnose all services.
- Open active incident.
- Approve or deny pending fix.
- Run `!status` equivalent.
- Ask AutOps natural language question.

---

### 4.2 Services Page

Route:

```text
/services
```

Purpose: All running services and containers.

Each service card should show:

- Service name.
- Container name.
- Current status: UP, DOWN, DEGRADED, UNKNOWN.
- Public URL.
- Internal port.
- Response time.
- Last checked timestamp.
- Restart count.
- Image name and tag.
- Owner.
- Dependencies.
- Risk level.

Actions:

- Diagnose.
- View logs.
- Request restart.
- Open shell-safe diagnostics.
- View config.
- View dependencies.
- Assign URL.
- Deploy new version.
- Roll back.

---

### 4.3 Service Detail Page

Route:

```text
/services/[serviceId]
```

Purpose: Deep view into one service.

Sections:

- Health status.
- HTTP checks.
- Docker status.
- Resource usage.
- Logs.
- Dependencies.
- Environment variables summary without exposing secrets.
- Recent incidents.
- Recent deployments.
- Runbooks available for this service.
- AI memory for this service.
- Recent AI recommendations.

Actions:

- Diagnose service.
- Fetch logs.
- Summarize logs.
- Restart request.
- Rebuild/redeploy.
- Rollback.
- Change assigned URL.
- Create backup.
- Open incident.
- Add service note to AI memory.

---

### 4.4 Incidents Page

Route:

```text
/incidents
```

Purpose: Incident command center.

Must show:

- Active incidents.
- Waiting-for-approval incidents.
- Resolved incidents.
- Ignored incidents.
- Severity filter: P1, P2, P3, P4.
- Status filter.
- Service filter.

Each incident card should show:

- Incident ID.
- Title.
- Affected service.
- Severity.
- Status.
- Detected time.
- Root cause summary.
- Recommended action.
- Current owner.

---

### 4.5 Incident Detail Page

Route:

```text
/incidents/[incidentId]
```

Purpose: Full RCA and recovery timeline.

Sections:

- Severity and status.
- Affected service.
- Timeline.
- AI diagnosis summary.
- Checks performed.
- Logs summary.
- Root cause.
- Recommended fix.
- Pending action approval panel.
- Post-fix verification.
- Lessons learned.
- Save-to-memory button.

Timeline event examples:

```text
Detected -> Diagnosed -> Proposed Fix -> Approved -> Executed -> Verified -> Resolved -> Memory Updated
```

---

### 4.6 Approvals Page

Route:

```text
/approvals
```

Purpose: Human-in-the-loop command execution.

Each approval card should show:

- Action ID.
- Service.
- Container.
- Command to execute.
- Risk level.
- Reason.
- AI confidence.
- Requested by.
- Created time.
- Expiry time.
- Required role.
- Linked incident.

Actions:

- Approve.
- Deny.
- Show logs first.
- Run diagnostics first.
- Edit action note.
- Escalate.

Important: approve by `action_id`, not container name.

---

### 4.7 Logs Page

Route:

```text
/logs
```

Purpose: Human-readable logs with AI help.

Features:

- Service/container selector.
- Line count selector.
- Search logs.
- Error highlighting.
- Warning highlighting.
- Copy logs.
- Download logs.
- AI summarize logs.
- Create incident from selected logs.
- Save log pattern to memory.

AI log summary should include:

- What happened.
- Most likely root cause.
- Whether this is recurring.
- Suggested next check.
- Suggested fix.

---

### 4.8 Deployments Page

Route:

```text
/deployments
```

Purpose: One-click and controlled deployments.

Features:

- Deploy from GitHub repository.
- Select branch.
- Select environment: staging, production.
- Build logs.
- Deployment status.
- Current version.
- Previous version.
- Rollback button.
- Deployment history.
- Approval requirement for production.
- Post-deployment health check.
- Auto-create incident if deployment fails.

Deployment flow:

```text
Select Service -> Select Branch -> Build -> Deploy -> Verify -> Mark Successful / Rollback
```

Supported deployment actions:

- Docker compose pull and up.
- Git pull and rebuild.
- Container image update.
- Static site build and publish.
- Environment variable update with approval.

---

### 4.9 URL and Domain Management Page

Route:

```text
/domains
```

Purpose: Make URL assignment easy.

Features:

- List all domains and subdomains.
- Assign subdomain to service.
- Show reverse proxy route.
- Show SSL certificate status.
- Request SSL certificate renewal.
- Detect broken DNS.
- Detect expired certificates.
- Show public URL health.
- Preview nginx/Caddy/Traefik config.
- Create route with approval.

Example action:

```text
Assign api.autops.online -> api-server:3000
```

Suggested integrations:

- Cloudflare API.
- Caddy API or config generation.
- Nginx reverse proxy config generation.
- Traefik labels.

---

### 4.10 Backups and NAS Page

Route:

```text
/storage
```

Purpose: Manage persistent data, backups, and NAS shares.

Features:

- Disk usage.
- Docker volumes.
- Mounted drives.
- NAS shares.
- SMB/NFS status.
- Backup jobs.
- Last backup time.
- Backup size.
- Restore points.
- Backup verification status.
- Create backup now.
- Restore backup with approval.
- Mount/unmount NAS with approval.

Useful commands behind runbooks:

```text
df -h
lsblk
docker volume ls
docker system df
mount
systemctl status smbd
```

NAS management can include:

- SMB share status.
- NFS export status.
- Connected clients.
- Share permissions.
- Storage alerts.
- Backup destination health.

---

### 4.11 Network and Router Page

Route:

```text
/network
```

Purpose: Server and router visibility.

Features:

- Public IP.
- Local IPs.
- Open ports.
- Firewall rules summary.
- Reverse proxy status.
- MikroTik router status.
- DHCP leases.
- WAN status.
- Port forwarding table.
- VPN/Tailscale status.

Important safety rule:

Router commands should only run when explicitly requested and should require high-trust approval.

---

### 4.12 Runbooks Page

Route:

```text
/runbooks
```

Purpose: Safe automation library.

Each runbook should show:

- Name.
- Description.
- Command template.
- Required role.
- Risk level.
- Approval requirement.
- Allowed services.
- Pre-check.
- Execution command.
- Post-check.
- Rollback strategy.

Example runbooks:

- Restart container.
- Show logs.
- Inspect container.
- Health check URL.
- Pull latest image.
- Docker compose up.
- Clear safe cache.
- Check disk usage.
- Backup volume.
- Restore backup.
- Assign URL.
- Renew SSL.
- Check router status.

---

### 4.13 AI Memory Page

Route:

```text
/memory
```

Purpose: Make AutOps smarter over time.

Memory should include:

- Service profiles.
- Known incidents.
- Past fixes.
- Deployment history.
- Architecture facts.
- Runbook outcomes.
- Recurring log patterns.
- User preferences.
- Maintenance windows.
- Risk rules.
- Ownership info.
- Known false positives.

Memory item examples:

```text
Service api-server often returns 502 for 20-30 seconds after postgres restarts. Wait 45 seconds before proposing restart.
```

```text
Do not restart postgres during business hours without owner approval.
```

```text
If website is down but api is healthy, check reverse proxy before restarting app.
```

Memory actions:

- Add memory.
- Edit memory.
- Archive memory.
- Mark as verified.
- Link memory to service.
- Link memory to incident.
- Convert incident lesson to memory.
- Search memory.

---

### 4.14 Audit Page

Route:

```text
/audit
```

Purpose: Accountability and security.

Show every important event:

- Who requested diagnostics.
- What AI proposed.
- Who approved.
- What command executed.
- What output came back.
- Whether verification passed.
- Whether memory was updated.

Filters:

- Actor.
- Source: dashboard, discord, autops.
- Service.
- Command.
- Date.
- Risk level.

---

### 4.15 Settings Page

Route:

```text
/settings
```

Sections:

- Discord integration.
- n8n webhook configuration.
- User roles.
- Approval policies.
- Alert policies.
- AI model settings.
- Memory settings.
- Notification channels.
- Server inventory.
- Secrets status without revealing secret values.

---

## 5. Command Palette

A command palette should exist globally.

Example commands:

```text
diagnose website
show api logs
restart worker
check disk
show active incidents
assign api.autops.online to api
summarize last deployment
what changed today?
why is the website slow?
```

The command palette sends a natural language prompt to:

```text
POST /api/autops/command
```

The AI can return:

- Direct answer.
- Diagnosis.
- Pending action.
- Incident update.
- Logs summary.
- Runbook recommendation.

---

## 6. One-Click DevOps Actions

These should be available as buttons but routed through policy checks.

### Safe / read-only actions

- Check status.
- Fetch logs.
- Inspect container.
- Check disk.
- Check memory.
- Check uptime.
- Check URL health.
- Check SSL certificate.
- Check DNS.
- Check open ports.

### Medium-risk actions requiring approval

- Restart container.
- Redeploy service.
- Rollback deployment.
- Clear application cache.
- Renew SSL certificate.
- Recreate reverse proxy route.
- Backup now.

### High-risk actions requiring owner approval

- Restart database.
- Restore backup.
- Delete container.
- Prune Docker volumes.
- Modify firewall.
- Modify router.
- Change DNS.
- Rotate secrets.
- Delete deployment.

---

## 7. Visual Design Direction

The dashboard should feel like a modern mission-control product.

Style:

- Dark mode first.
- Clean cards.
- Status badges.
- Incident timelines.
- Command center layout.
- Subtle animations.
- Clear risk colors.
- No unnecessary decorative charts.
- Every widget should be actionable.

UX principle:

```text
Every screen should answer: What is broken? Why? What can I safely do next?
```

---

## 8. MVP Priority

Build in this order:

1. Overview page.
2. Service cards.
3. Pending approvals.
4. Command palette.
5. Service detail page.
6. Logs viewer.
7. Incident detail page.
8. Approve/deny buttons.
9. AI memory page.
10. Deployment page.
11. Domain management.
12. Storage/NAS.
13. Network/router.
14. Runbooks.
15. Audit.

---

## 9. Hackathon Demo Flow

Recommended demo:

1. Open dashboard overview.
2. Show all services healthy.
3. Simulate one service down.
4. Dashboard shows active incident.
5. Click Diagnose.
6. AI explains issue.
7. AI proposes safe fix.
8. Click Approve.
9. Workflow restarts service.
10. Auto-verification passes.
11. Incident timeline updates.
12. Click Save Lesson to Memory.
13. Ask AI: “What happened last time this service failed?”
14. AI answers using memory.

