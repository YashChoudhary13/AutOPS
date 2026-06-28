---
Status: Active
Source Docs:
  - docs/02-target-architecture.md
  - docs/00-project-brief.md
  - docs/06-progress-status.md
Last Updated: 2026-06-27
---

# System Architecture

## Overview

Target architecture:

```text
Browser Dashboard
  -> Next.js API routes
  -> AutOps API gateway
  -> Workflow connector profile
  -> n8n dashboard webhook
  -> Unified input gateway
  -> Command router
  -> Policy engine
  -> AI diagnosis / runbooks / tools
  -> Database / memory / Discord / dashboard response
```

The browser should never call n8n directly.

## Components

### Dashboard

Primary control plane for operators.

Responsibilities:

- Display system state.
- Present incidents, actions, logs, services, deployments, domains, storage, network, runbooks, memory, and audit events.
- Collect operator intent through buttons and command palette.
- Send actions through `/api/autops/*`.

### Next.js API Gateway

Browser-safe boundary.

Responsibilities:

- Authenticate users.
- Attach user/session context.
- Verify request shape.
- Proxy permitted commands to n8n.
- Load workflow connector profiles so the dashboard can target managed or existing n8n workflows.
- Return typed JSON responses.
- Hide n8n URLs and credentials.

### n8n Backend

Automation engine.

Responsibilities:

- Normalize Discord, dashboard, and chat inputs.
- Route commands.
- Call AI for diagnosis and summarization.
- Execute read-only checks.
- Create pending actions.
- Execute approved runbooks.
- Run verification.
- Write incident, action, audit, and memory records.
- Notify Discord.

### AI Agent

Reasoning and summarization layer.

Responsibilities:

- Diagnose symptoms using service profiles, memory, logs, checks, and tool output.
- Explain likely cause and next safe step.
- Propose actions rather than directly modifying infrastructure.
- Produce structured outputs for deterministic validation.

## Integration Points

- Dashboard to `/api/autops/*`.
- API gateway to n8n dashboard webhook through a workflow connector profile.
- Discord to n8n Discord input.
- n8n to SSH/HTTP/router tools.
- n8n to durable data tables.
- AI memory to semantic retrieval.
- Graphify to code/workflow/dependency graph.

## Key Data Flows

- User command flow: dashboard or Discord input to unified gateway to router to AI/tool response.
- Approval flow: proposed action to pending action to human approval to execution to verification.
- Incident flow: detection to diagnosis to action to resolution to memory/audit.

See [[Data Flow]].

## Risks

- Current workflow has no dashboard webhook.
- Current approval model uses container names instead of action IDs.
- No deterministic command validator exists yet.
- No durable incident/audit/memory model exists yet.
- Dashboard JSON response contract is not implemented.
- Workflow connector profile is not implemented yet.

## Open Architecture Questions

- What should be the first durable database?
- Which routes should be live-backed first?
- Where should n8n state end and app state begin?
- Which existing-workflow adapter should be supported first?
- How should Graphify connect to workflow and source-code metadata?

## Source Notes

This note is extracted from `02-target-architecture.md` and status docs.
