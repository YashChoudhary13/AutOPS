---
Status: Active
Source Docs:
  - docs/07-gpt55-orchestration-prompt.md
  - docs/08-agent-handoff-guide.md
Last Updated: 2026-06-27
---

# Codex Prompt Library

## Repo Inspection

```text
Inspect the repo and report the current structure. Read README.md, docs/README.md, docs/00-project-brief.md, docs/01-current-workflow-audit.md, docs/06-progress-status.md, and the relevant docs/vault notes. Identify Built, Partial, and Aspirational capabilities before making changes.
```

## Frontend Build

```text
Build the AutOps dashboard MVP using the design system in Design Direction, Dashboard UX Blueprint, and Motion System. Use realistic mock data shaped like API Contracts until live endpoints exist. Do not build a landing page. Do not imply roadmap-only modules are live.
```

## API Integration

```text
Implement /api/autops/* routes according to API Contracts. The browser must not call n8n directly. Attach user/source/request context, avoid exposing secrets, return stable JSON, and log audit-worthy actions.
```

## Test Writing

```text
Add focused tests for the behavior being changed. Prioritize command parsing, action-ID approval flow, policy validation, API response shape, and safety regressions.
```

## n8n Migration Guard

```text
Before changing generated n8n drafts, run npm run build:n8n-draft, npm run check:n8n-import, npm run check:n8n-scope, and npm test. Treat teammate workflow exports as source, generated drafts as inactive review artifacts, and live n8n as unchanged unless an operator imports and activates the drafts.
```

## Refactor

```text
Refactor only within the requested scope. Preserve existing behavior unless intentionally changing it. Update affected vault notes and formal docs if the refactor changes architecture, API contracts, or workflow behavior.
```

## Documentation Update

```text
Update both the living vault note and the formal handoff doc when durable project knowledge changes. Preserve source docs unless explicitly asked. Add source notes and Last Updated metadata to major vault notes.
```

## Git / Change Summary

```text
Summarize changed files, why they changed, verification performed, unresolved risks, and the next safest step. Do not claim tests passed unless they were run.
```

## Source Notes

This library adapts the orchestration and handoff guidance for Codex implementation sessions.
