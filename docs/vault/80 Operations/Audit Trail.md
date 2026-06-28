---
Status: Planned
Source Docs:
  - docs/04-data-and-api-contract.md
  - docs/05-engineering-roadmap.md
  - docs/06-progress-status.md
Last Updated: 2026-06-27
---

# Audit Trail

## What Actions Must Be Logged

- Diagnosis requested.
- Action proposed.
- Action approved.
- Action denied.
- Command executed.
- Verification passed.
- Verification failed.
- Incident created.
- Incident resolved.
- Deployment started/completed/failed.
- Memory created.
- Memory verified.
- Policy blocked command.

## Required Log Fields

- `id`
- `time`
- `actor`
- `source`
- `event_type`
- `service_id`
- `incident_id`
- `action_id`
- `command`
- `result`
- `metadata_json`

## Dashboard Connection

The dashboard should show audit events for services, incidents, actions, deployments, memory changes, and policy blocks.

## Discord Connection

Discord should receive selected high-signal notifications, but Discord is not the audit log.

## Agent Memory Connection

Resolved incidents and verified outcomes can produce memory suggestions. Audit data helps establish provenance.

## Retention / Open Questions

- What retention period should audit logs use?
- Should audit logs be immutable?
- Which events require owner visibility?
- Where should audit data live first?

## Source Notes

The audit model comes from `04-data-and-api-contract.md` and roadmap/status gaps.

