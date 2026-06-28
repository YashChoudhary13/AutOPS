---
Status: Active
Source Docs:
  - docs/03-frontend-design-and-motion.md
  - docs/04-data-and-api-contract.md
  - docs/05-engineering-roadmap.md
Last Updated: 2026-06-27
---

# Dashboard UX Blueprint

## Dashboard Purpose

The dashboard is the main AutOps control plane. Discord remains a fast-response surface, but the dashboard should be where operators inspect services, diagnose incidents, review approvals, watch verification, and maintain operational memory.

## Primary User Journey

1. Open [[Home]] or dashboard Overview.
2. See current system health.
3. Notice incident, degraded service, or pending approval.
4. Run diagnosis or inspect service detail.
5. Review AI evidence and recommended next safe step.
6. Approve, deny, or defer proposed action.
7. Watch execution and verification.
8. Save useful lesson to memory when appropriate.

## Pages / Screens

- Overview.
- Services.
- Service detail.
- Incidents.
- Incident detail.
- Approvals.
- Logs.
- Runbooks.
- AI Memory.
- Deployments.
- Domains.
- Storage / NAS.
- Network / Router.
- Audit.
- Settings.

## Main Widgets

- Global command palette.
- Server health strip.
- Service status cards.
- Service table/list hybrid.
- Service dependency map.
- Incident timeline.
- Approval drawer.
- AI recommendation panel.
- Logs viewer.
- Runbook card.
- Audit table.
- Memory card.
- Status and risk badges.

## DevOps Command Center

The overview should act as a triage board, not a pile of metrics. It should show the current operational state, active incidents, pending approvals, service health, AI recommendation, and recent audit/deploy activity.

## Approval Queue

Approvals should show:

- Action ID.
- Service and container.
- Exact command.
- Risk.
- Reason.
- Expiry.
- Related incident.
- Pre-checks and expected post-checks.

The exact command must always be visible.

## Workflow Monitor

For diagnosis and approved actions, show event-driven progress:

- Loading service profile.
- Checking HTTP.
- Inspecting container.
- Fetching logs.
- Comparing memory.
- Creating pending action.
- Executing runbook.
- Verifying result.

## Infrastructure Overview

Use a service map or dependency strip when data exists. It should help the operator see relationships, not decorate the page.

## Deployment Controls

Deployment and rollback controls are roadmap items. They should require policy validation, audit logging, and verification before being treated as live controls.

## Incident View

Incident detail should be a timeline of evidence and decisions, not one large AI answer. It should connect symptoms, diagnosis, proposed action, approval, execution, verification, and memory.

## Agent Memory View

Memory is operational knowledge with provenance. Show type, service, confidence, verified state, source, last used, and related incident.

## Settings / Integrations

Settings should eventually cover roles, webhook secrets, service allowlists, command policy, Discord sync, n8n integration, and memory behavior.

## Source Notes

This note extracts the page and component blueprint from the design doc and roadmap.

