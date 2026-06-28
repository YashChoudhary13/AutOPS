---
Status: Draft
Source Docs:
  - docs/00-project-brief.md
  - docs/02-target-architecture.md
  - docs/04-data-and-api-contract.md
  - README.md
Last Updated: 2026-06-27
---

# Service Registry

This is a working registry until a real `services` table exists.

Do not store secrets or sensitive endpoint values here.

## Component: Dashboard

- Purpose: primary control plane.
- Owner/status: Aspirational; not implemented yet.
- Inputs: user commands, clicks, API data.
- Outputs: API calls, approval decisions, displayed operational state.
- Dependencies: `/api/autops/*`, API gateway, data contracts.
- Related notes: [[Dashboard UX Blueprint]], [[API Contracts]].
- Open questions: mock-only first or partially live?

## Component: Next.js API Gateway

- Purpose: browser-safe boundary to AutOps backend.
- Owner/status: Aspirational.
- Inputs: dashboard requests.
- Outputs: normalized backend/n8n requests and stable JSON responses.
- Dependencies: authentication, n8n dashboard input, data store.
- Related notes: [[System Architecture]], [[API Contracts]].
- Open questions: storage/backend ownership.

## Component: n8n Workflow

- Purpose: automation engine.
- Owner/status: Partial; current workflow exists.
- Inputs: Discord/chat currently; dashboard target later.
- Outputs: AI/tool results and Discord replies currently; dashboard JSON target later.
- Dependencies: AI Agent, command router, tools, data tables.
- Related notes: [[Current Workflow Summary]], [[Workflow Backlog]].
- Open questions: unified input gateway shape and dashboard response routing.

## Component: Command Router

- Purpose: classify commands and route work.
- Owner/status: Partial.
- Inputs: normalized chat input.
- Outputs: route decisions, pending actions, replies.
- Dependencies: `pending_actions`, policy engine target.
- Related notes: [[Command Router Spec]], [[Approval Rules]].
- Open questions: migration to action IDs.

## Component: Discord

- Purpose: quick-response and alerting surface.
- Owner/status: Built as current input/reply path.
- Inputs: user messages and workflow notifications.
- Outputs: n8n input, operator-visible alerts.
- Dependencies: n8n Discord integration.
- Related notes: [[Discord Integration]].
- Open questions: action buttons and notification policy.

## Component: AI Agent

- Purpose: diagnosis, summarization, and recommendation.
- Owner/status: Built/Partial.
- Inputs: prompts, tool results, retrieval.
- Outputs: diagnosis, proposed actions, explanations.
- Dependencies: model, memory, tools, policy validation.
- Related notes: [[Agent Operating Manual]], [[Safety and Permissions Model]].
- Open questions: structured output and memory usage.

## Component: Pinecone Retrieval

- Purpose: semantic retrieval for AutOps knowledge.
- Owner/status: Built for retrieval; memory write/sync is Aspirational.
- Inputs: embedded knowledge.
- Outputs: retrieved context for AI Agent.
- Dependencies: embeddings and memory workflow.
- Related notes: [[Graphify Plan]], [[Glossary]].
- Open questions: sync policy from verified memory.

## Component: Graphify

- Purpose: AI/code graph layer.
- Owner/status: Planned.
- Inputs: code, workflow, docs, APIs.
- Outputs: graph queries and dependency maps.
- Dependencies: repo structure and graph tooling.
- Related notes: [[Graphify Plan]], [[Code Graph Questions]].
- Open questions: what to index first.

## Example Future App Services

These names appear in source docs as realistic mock/service examples, not confirmed live inventory:

- Website.
- API Server.
- PostgreSQL.
- Redis.
- n8n.
- Grafana.
- Worker.
- Reverse Proxy.

## Source Notes

This registry is extracted from architecture/API docs and README. It avoids sensitive server details.

