---
Status: Draft
Source Docs:
  - docs/01-current-workflow-audit.md
  - docs/02-target-architecture.md
  - docs/05-engineering-roadmap.md
Last Updated: 2026-06-27
---

# DevOps Runbook

This runbook captures target operational procedures. Unknown exact commands are marked TODO and should not be guessed.

## Health Checks

Purpose: determine whether a service is up, degraded, down, or unknown.

Steps:

1. Check dashboard overview.
2. Check service detail.
3. Run read-only status command through AutOps.
4. Check HTTP health.
5. Check container status.
6. Fetch recent logs.
7. Check disk, memory, and uptime.

Verification:

- Service status is clear.
- Evidence is attached to incident or diagnosis.

## Deployment

Status: Aspirational.

Steps:

1. Validate user role.
2. Select service and branch.
3. Create deployment request.
4. Create pending action if modifying infrastructure.
5. Run deployment runbook.
6. Verify public health.
7. Update deployment status.
8. Write audit event.

TODO: define exact deployment command templates.

## Rollback

Status: Aspirational.

Steps:

1. Identify failed deployment.
2. Validate rollback target.
3. Create pending action.
4. Human approves.
5. Run rollback command.
6. Verify service.
7. Update incident and deployment status.

TODO: define rollback command templates.

## Restart Services

Status: Target.

Steps:

1. Run diagnosis first.
2. Confirm exact service/container.
3. Create pending action with action ID.
4. Show exact restart command.
5. Human approves.
6. Execute through runbook.
7. Verify service is healthy.
8. Update audit trail and incident.

Never restart directly from AI output.

## Check Logs

Current workflow supports log retrieval by container. Target flow should support service IDs and line counts.

Steps:

1. Select service.
2. Choose tail count.
3. Fetch logs through API/n8n.
4. Display logs with severity and timestamps.
5. Optionally ask AutOps to summarize selected excerpt.

## n8n Workflow Failure

Steps:

1. Check whether Discord/dashboard input reached n8n.
2. Check command router path.
3. Check tool subworkflow result.
4. Check response routing.
5. Record failure in [[Incident Log]] if user-impacting.

TODO: define non-sensitive troubleshooting commands.

## Discord Notification Failure

Steps:

1. Confirm dashboard/API state is still available.
2. Check n8n Discord reply path.
3. Check whether notifications are failing for all events or one route.
4. Do not expose tokens or webhook values in logs.

## Agent Failure

Steps:

1. Check whether command should route to AI or deterministic handler.
2. Verify AI tool availability.
3. Fall back to read-only checks where safe.
4. Do not allow AI failure to bypass policy validation.

## Dashboard Failure

Steps:

1. Check whether API gateway is reachable.
2. Check whether mock data or live data mode is expected.
3. Check browser-safe API errors.
4. Preserve Discord quick-response path if dashboard is down.

## Incident Escalation

Escalate when:

- Verification fails after approved action.
- Service remains down.
- Risk is high or critical.
- Router/network/database action is required.
- Operator role is insufficient.

## Source Notes

This runbook is a target operational skeleton from architecture, workflow audit, and roadmap docs.

