# Project Brief

## What AutOps Is

AutOps is intended to become an AI-assisted DevOps control plane for small teams, startup operators, indie builders, and hackathon teams that need production-style operations without a full SRE team.

The product should make day-to-day operations feel visual, safe, and fast:

- See what is running.
- Understand what is broken.
- Ask an AI to diagnose problems.
- Approve proposed fixes with human control.
- Inspect logs, incidents, deployments, domains, storage, network, and runbooks.
- Store operational memory so future recommendations improve.

Discord remains the quick alert and command surface. The dashboard becomes the primary control plane.

## Current Reality

The exported n8n workflow is much smaller than the aspirational specs.

Built today:

- Discord webhook at `POST /webhook/autops-discord`.
- Chat trigger path connected directly to the AI Agent.
- AI Agent with OpenRouter model.
- Simple memory buffer.
- Pinecone vector retrieval tool.
- HTTP website-check tool subworkflow.
- SSH server tool subworkflow.
- MikroTik router tool subworkflow.
- Command routing for exactly `!approve`, `!deny`, and `!logs`.
- Pending action lookup through one n8n Data Table named `pending_actions`.
- Discord replies through Discord API HTTP requests.

Not built yet:

- Dashboard webhook at `/webhook/autops-dashboard`.
- Next.js dashboard.
- API gateway under `/api/autops/*`.
- Services, incidents, incident events, runbooks, audit events, memory, deployments, domains, or storage tables.
- Action-ID based approvals.
- Deterministic command policy engine.
- Runbook executor.
- Auto-verification.
- Dashboard authentication and RBAC.
- Memory write/review flow.
- Deployment, domain, NAS, and network dashboard modules.

## Source Hierarchy

Use this order when sources disagree:

1. `docs/reference/autops-main.n8n.json` - source of truth for what is implemented.
2. `docs/01-current-workflow-audit.md` - distilled audit of the JSON.
3. `docs/reference/AUTOPS_WORKFLOW_IMPLEMENTATION_SPEC.md` - target backend roadmap.
4. `docs/reference/AUTOPS_DASHBOARD_FEATURE_SPEC.md` - target dashboard roadmap.
5. `docs/reference/AUTOPS_FRONTEND_CLAUDE_PROMPT.md` - original frontend prompt, useful but should be superseded by the prompt in this repo.
6. `docs/reference/interrupted-chat-context.txt` - conversation context and decisions.

## Product North Star

Every AutOps screen and workflow should answer:

```text
What is broken? Why? What can I safely do next?
```

## Implementation Posture

Do not flatten the vision down to the current workflow. Keep the full dashboard/control-plane idea, but label status honestly:

- Built: verified in the current workflow or implementation.
- Partial: some supporting pieces exist, but the user-facing capability is incomplete.
- Aspirational: present in the specs, not yet implemented.

