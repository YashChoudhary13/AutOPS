---
Status: Active
Source Docs:
  - docs/00-project-brief.md
  - docs/03-frontend-design-and-motion.md
  - README.md
Last Updated: 2026-06-27
---

# Product Vision

## Problem

Small teams, indie builders, hackathon teams, and startup operators need production-style operations without a full SRE team. They need a way to understand what is running, what is broken, what changed, and what can be safely fixed.

## Target Users

- Small engineering teams.
- Startup operators.
- Indie builders.
- Hackathon teams.
- Technical founders managing their own infrastructure.

## Core Value Proposition

AutOps is an AI-assisted DevOps command center that makes operations visual, understandable, and safer.

It should help operators:

- See what is running.
- Understand what is broken.
- Ask AI to diagnose issues.
- Approve proposed fixes with human control.
- Inspect logs, services, incidents, deployments, domains, storage, network, and runbooks.
- Preserve operational memory so future recommendations improve.

## Main Features

- Dashboard overview.
- Services and container status.
- Incident tracking.
- Approval queue.
- Logs viewer.
- Command palette.
- AI diagnosis and recommendation panel.
- Runbooks.
- Audit trail.
- AI memory.
- Deployment, domain, storage, and network modules as the roadmap expands.

## What Makes The Dashboard Special

The dashboard is not a generic admin panel. It should feel like a real operations cockpit:

- Calm until something is wrong.
- Fast when the operator has intent.
- Serious when an action can change infrastructure.
- Animated through system state, not decoration.
- Honest about what is live-backed vs roadmap-only.

## Success Criteria

- A new agent can understand the project from the docs and vault.
- Operators can answer: "What is broken? Why? What can I safely do next?"
- Modifying actions require clear approval and auditability.
- The AI proposes and explains; deterministic workflow code validates.
- The system learns from incidents without blindly trusting generated memory.

## Source Notes

This note consolidates the product brief and design direction.

