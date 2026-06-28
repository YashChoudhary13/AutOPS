---
Status: Draft
Source Docs:
  - docs/01-current-workflow-audit.md
  - docs/02-target-architecture.md
  - docs/04-data-and-api-contract.md
Last Updated: 2026-06-27
---

# Dependency Map

## Current Workflow Dependency Map

```mermaid
flowchart TD
  Discord["Discord message"] --> N8N["n8n workflow"]
  Chat["Chat trigger"] --> Agent["AI Agent"]
  N8N --> Router["Command Router"]
  Router --> Agent
  Router --> Pending["pending_actions lookup"]
  Pending --> SSH["SSH subworkflow"]
  Agent --> Pinecone["Pinecone retrieval"]
  Agent --> HTTP["Website checker"]
  Agent --> RouterTool["Router tool"]
  SSH --> DiscordReply["Discord reply"]
  Agent --> DiscordReply
```

## Target Dependency Map

```mermaid
flowchart TD
  Browser["Dashboard"] --> API["/api/autops/*"]
  API --> Webhook["n8n dashboard input"]
  Discord["Discord"] --> Gateway["Unified Input Gateway"]
  Webhook --> Gateway
  Gateway --> Router["Command Router"]
  Router --> Policy["Policy Engine"]
  Policy --> AI["AI Diagnosis"]
  Policy --> Runbooks["Runbook Executor"]
  Runbooks --> Tools["SSH / HTTP / Router Tools"]
  AI --> Memory["AI Memory"]
  AI --> Pinecone["Pinecone"]
  Runbooks --> Verify["Auto-verification"]
  Verify --> Incidents["Incidents"]
  Verify --> Audit["Audit Trail"]
  Incidents --> Dashboard["Dashboard State"]
  Audit --> Dashboard
  Verify --> DiscordOut["Discord Notifications"]
```

## Known Components

- Dashboard.
- API gateway.
- n8n.
- Command Router.
- Policy Engine.
- AI Agent.
- Pinecone retrieval.
- SSH subworkflow.
- HTTP checker.
- Router tool.
- Data tables.
- Discord.
- Graphify.

## To Fill Later

- Real service/container registry.
- API route implementation files.
- Dashboard component tree.
- n8n node IDs and non-sensitive labels.
- Runbook dependencies.

## Source Notes

This map combines current workflow audit and target architecture. It intentionally omits sensitive operational values.

