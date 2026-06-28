---
Status: Active
Source Docs:
  - docs/05-engineering-roadmap.md
  - docs/06-progress-status.md
  - docs/08-agent-handoff-guide.md
Last Updated: 2026-06-27
---

# Current Focus

## Active Phase

Phase 1: backend safety foundation.

Phase 0 documentation and vault setup is in progress in this repo. The next engineering work should strengthen the backend before expanding dashboard control.

## Current Goal

Make the current workflow safer and less ambiguous before exposing more control through a dashboard.

## In-Progress Work

- Phase 1 local safety primitives have started in `src/autops`.
- Command parsing, action-ID validation, command policy checks, pending action creation, approval, denial, and audit-event shaping are implemented locally.
- Generated n8n action-ID drafts exist at `workflows/autops-main.action-id-draft.json` and `workflows/autops-health-check.action-id-draft.json`.
- The generated drafts are inactive and not imported; the main draft now includes pending-action Data Table updates for approved, denied, executed, and failed states.

## Next Actions

1. Review/import `workflows/autops-main.action-id-draft.json` and `workflows/autops-health-check.action-id-draft.json` into n8n as inactive drafts.
2. Upgrade `pending_actions` with status, expiry, risk, requester, approver, result, and verification data.
3. Verify generated Data Table update nodes against the real n8n table columns.
4. Add a dedicated audit-events table or workflow once the pending-action lifecycle is stable.
5. Add dashboard webhook and unified input gateway only after the safety foundation is stronger.

## Blockers

- Durable data storage choice is not finalized.
- Dashboard app does not exist yet.
- Dashboard webhook and `/api/autops/*` gateway are not implemented.
- Current workflow replies are Discord-message oriented, not dashboard JSON.
- Action-ID approval exists in local primitives and generated n8n drafts.
- The live n8n workflows still use container-name approvals until the drafts are reviewed/imported.

## Read Before Coding

- [[Current Workflow Summary]]
- [[Command Router Spec]]
- [[Safety and Permissions Model]]
- [[API Contracts]]
- [[Agent Operating Manual]]
- [[Decision Log]]

## Source Notes

Current focus comes from the engineering roadmap, progress status, and agent handoff guide.
