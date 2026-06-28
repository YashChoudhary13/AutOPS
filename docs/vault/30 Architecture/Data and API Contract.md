---
type: architecture
status: active
tags:
  - autops
  - api
  - data
---

# Data and API Contract

Primary source: [[04-data-and-api-contract]].

## Target API Boundary

Frontend calls:

```text
/api/autops/*
```

The browser should never call n8n directly.

## Target Data Groups

- Services.
- Incidents.
- Incident events.
- Pending actions.
- Runbooks.
- Audit events.
- AI memory.
- Deployments.
- Domains.
- Storage assets.

## Current Reality

The exported workflow only shows a `pending_actions` lookup and container-name approval matching.
