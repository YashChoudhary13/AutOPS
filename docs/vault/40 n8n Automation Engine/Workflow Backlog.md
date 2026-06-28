---
Status: Active
Source Docs:
  - docs/01-current-workflow-audit.md
  - docs/05-engineering-roadmap.md
  - docs/06-progress-status.md
Last Updated: 2026-06-27
---

# Workflow Backlog

## Required For Dashboard MVP

- Define workflow connector profiles for managed workflows and existing workflow adapters.
- Define integration profile metadata for AI provider, notification, SSH/infrastructure, knowledge-store, and workflow credentials.
- Review/import generated main action-ID draft workflow from `workflows/autops-main.action-id-draft.json`.
- Review/import generated health-check action-ID draft workflow from `workflows/autops-health-check.action-id-draft.json`.
- Review generated Data Table update nodes against real `pending_actions` columns.
- Add dedicated audit-event write nodes after the pending-action lifecycle is stable.
- Add dashboard webhook.
- Add shared-secret verification for dashboard-to-n8n calls.
- Normalize dashboard input.
- Create unified input gateway.
- Return structured JSON to dashboard.
- Keep Discord replies for Discord-originated requests.
- Add source-aware response routing.
- Add service lookup.
- Add action-ID approval flow.

## Reliability Improvements

- Verify deny state persistence after draft import.
- Verify approval state persistence after draft import.
- Verify executed/failed state persistence after SSH result.
- Add action expiry.
- Add result and verification fields.
- Add incident events.
- Add retry/error handling for tool workflows.
- Add source-aware error messages.

## Security Improvements

- Wire deterministic command policy validator from `src/autops` into the execution path.
- Command allowlist.
- Service/container allowlist.
- Role checks.
- Webhook secret verification.
- Secret masking.
- Block high-risk commands by default.

## Observability Improvements

- Audit events.
- Incident timeline.
- Workflow status events.
- Execution duration.
- Verification results.
- Failure reason tracking.

## Future Automation Ideas

- Runbook executor.
- Deployment workflow.
- Rollback workflow.
- Backup workflow.
- URL/domain assignment workflow.
- SSL renewal workflow.
- Memory suggestion workflow.
- Pinecone sync workflow.
- Discord action buttons.

## Generated Draft

- Snippets: `workflows/n8n-code/`
- Generator: `scripts/build-n8n-action-id-draft.js`
- Outputs:
  - `workflows/autops-main.action-id-draft.json`
  - `workflows/autops-health-check.action-id-draft.json`

## Source Notes

This backlog is extracted from current workflow gaps and roadmap phases.
