---
Status: Active
Source Docs:
  - docs/00-project-brief.md
  - docs/02-target-architecture.md
  - docs/09-obsidian-vault-structure.md
  - README.md
Last Updated: 2026-06-27
---

# Project Map

This is the working map of AutOps across product, dashboard, n8n, agents, Git, Graphify, and operations.

## Product Layer

- [[Product Vision]]
- [[Roadmap]]
- [[Feature Backlog]]
- [[Decision Log]]

Purpose: define why AutOps exists, who it serves, and which roadmap items are Built, Partial, or Aspirational.

## Frontend / Dashboard Layer

- [[Design Direction]]
- [[Dashboard UX Blueprint]]
- [[Motion System]]
- [[API Contracts]]
- [[Dashboard Workflow Compatibility]]
- [[Credential and Integration Model]]

Purpose: build the actual DevOps control plane, not a marketing page. The dashboard is the primary control surface.

## n8n Automation Layer

- [[Existing Workflow Repo]]
- [[Fresh n8n Setup]]
- [[n8n Import Checklist]]
- [[Current Workflow Summary]]
- [[Workflow Backlog]]
- [[Discord Integration]]

Purpose: orchestrate Discord input, dashboard input, AI diagnosis, command routing, tool execution, approvals, verification, memory, and notifications.

## Command Router Layer

- [[Command Router Spec]]
- [[Safety and Permissions Model]]
- [[Approval Rules]]

Purpose: normalize commands, classify risk, create pending actions, and keep modifying operations behind human approval and deterministic validation.

## Discord Notification Layer

- [[Discord Integration]]
- [[Audit Trail]]

Purpose: keep Discord as fast-response and alerting surface while the dashboard becomes the main control plane.

## Memory / Graphify Layer

- [[Graphify Plan]]
- [[Code Graph Questions]]
- [[Dependency Map]]
- [[Glossary]]
- [[Service Registry]]

Purpose: let agents and humans understand how code, workflows, services, prompts, and operational memory connect.

## Execution Agents Layer

- [[Agent Operating Manual]]
- [[Claude Prompt Library]]
- [[Codex Prompt Library]]
- [[Agent Session Log]]

Purpose: make Codex, Claude, and future agents consistent, context-aware execution partners.

## Operations Layer

- [[DevOps Runbook]]
- [[Incident Log]]
- [[Approval Rules]]
- [[Audit Trail]]

Purpose: define how AutOps handles incidents, approvals, logs, rollback, verification, and auditability.

## Source Document Index

- [[Source Material Index]]
- [[Formal Docs Map]]

## Source Notes

This map is derived from the product brief, target architecture, and Obsidian vault structure docs.
