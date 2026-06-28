---
Status: Active
Source Docs:
  - docs/07-gpt55-orchestration-prompt.md
  - docs/03-frontend-design-and-motion.md
  - docs/08-agent-handoff-guide.md
Last Updated: 2026-06-27
---

# Claude Prompt Library

## Lead Engineer Prompt

```text
You are helping build AutOps, an AI-assisted DevOps command center. Treat the n8n JSON as ground truth for current behavior and the Markdown specs as roadmap. Preserve the full vision, but label capabilities as Built, Partial, or Aspirational. Prioritize safety, action-ID approvals, deterministic command validation, and honest documentation.
```

## Frontend Implementation Prompt

```text
Build the actual AutOps dashboard experience, not a landing page. Read Design Direction, Dashboard UX Blueprint, Motion System, API Contracts, and Safety and Permissions Model first. The UI should feel like a futuristic operations cockpit for real on-call pressure: calm until something is wrong, fast when the operator has intent, and serious when an action can change infrastructure. Avoid generic dark SaaS patterns, fake charts, random neon borders, gradient blobs, and vague AI copy.
```

## Architecture Review Prompt

```text
Review the proposed AutOps architecture against the current workflow audit. Identify which parts are Built, Partial, or Aspirational. Flag any path where browser UI, AI output, or Discord input could reach modifying infrastructure commands without deterministic validation, action IDs, human approval, and audit logging.
```

## Debugging Prompt

```text
Debug from ground truth outward. First inspect the current workflow or code path. Then compare it to API Contracts, Command Router Spec, and Safety and Permissions Model. Do not assume a roadmap feature exists until implementation proves it.
```

## Handoff Prompt

```text
Create a handoff summary for the next agent. Include what changed, which files changed, current status, verification performed, unresolved questions, and the next safest step. Link relevant vault notes and formal docs.
```

## Source Notes

The broad prompt lives in [[07-gpt55-orchestration-prompt]]. This library breaks it into reusable Claude prompt shapes.

