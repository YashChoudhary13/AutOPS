---
Status: Active
Source Docs:
  - docs/06-progress-status.md
  - docs/05-engineering-roadmap.md
  - docs/09-obsidian-vault-structure.md
Last Updated: 2026-06-27
---

# Change Journal

Do not invent completed work. Record only confirmed documentation or implementation changes.

## 2026-06-27

### Documentation

- Created formal docs hub.
- Preserved source materials in `docs/reference`.
- Added current workflow audit.
- Added target architecture.
- Added data/API contract.
- Added engineering roadmap.
- Added progress status ledger.
- Added agent handoff guide.
- Added GPT-5.5 orchestration prompt.

### Design

- Expanded frontend design and motion doc into a stronger taste guide.
- Added guidance to avoid generic AI-made dashboard patterns.
- Added static dashboard prototype under `dashboard/`.
- Added pixel-test screenshots under `artifacts/pixel-test/`.
- Fixed mobile table/topology clipping found during browser pixel testing.

### Vault

- Made `docs/` the Obsidian vault root.
- Added `docs/vault/` as living project brain.
- Added Formal Docs Map.
- Populated canonical vault notes from source docs.

### Local Implementation

- Added `package.json` with `npm test`.
- Added `npm run build:n8n-draft`.
- Added `src/autops` safety core:
  - command parsing and routing
  - action-ID approval validation
  - pending action creation
  - approval/denial state transitions
  - deterministic shell command policy checks
  - approve/deny audit-event shaping
- Added Node test coverage in `test/autops.test.js`.
- Added n8n Code node snippets in `workflows/n8n-code/`.
- Added generated inactive main draft workflow at `workflows/autops-main.action-id-draft.json`.
- Added generated inactive health-check draft workflow at `workflows/autops-health-check.action-id-draft.json`.
- Added generated `pending_actions` Data Table update nodes for approved, denied, executed, and failed states in the main draft workflow.
- Added teammate workflow source snapshots under `workflows/source/teammate/` and made the generator prefer the cloned teammate workflow when present.
- Added `npm run check:n8n-import` and `npm run check:n8n-scope` guardrails for import readiness and migration scope.
- Added `npm run prepare:n8n-import` to build an operator import package under `artifacts/n8n-import/`.
- Added workflow migration tests in `test/n8n-draft.test.js`.

### Safety Status

- Local action-ID and policy primitives exist.
- Generated inactive n8n drafts exist for main approval, health-check action creation, and pending-action lifecycle updates.
- Live/exported n8n workflow is not updated yet.
- Dedicated audit-events table is not added yet.
- No dashboard app yet.
- Static dashboard prototype exists, but the real API-backed app is not built yet.
- No dashboard webhook yet.

## Source Notes

This journal extracts confirmed progress from the progress status and current documentation work.
