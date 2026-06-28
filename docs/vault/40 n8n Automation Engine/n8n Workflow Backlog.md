---
type: backlog
status: active
tags:
  - autops
  - n8n
  - backlog
---

# n8n Workflow Backlog

Canonical note: [[Workflow Backlog]].

## Safety Foundation

- Add action IDs.
- Upgrade pending action schema.
- Add deterministic command policy validator.
- Persist deny status.
- Persist approval/execution status.
- Add audit events.

## Dashboard Integration

- Add dashboard webhook input. Exact webhook paths should stay out of vault notes.
- Normalize dashboard input.
- Create unified input gateway.
- Return structured JSON for dashboard.

## Incident Lifecycle

- Add incidents table.
- Add incident events table.
- Create/update incidents during diagnosis.
- Tie pending actions to incidents.

## Memory

- Add AI memory table.
- Create memory suggestions after resolved incidents.
- Require verification.
- Sync selected memory to Pinecone.
