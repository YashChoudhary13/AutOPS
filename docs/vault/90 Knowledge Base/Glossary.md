---
Status: Active
Source Docs:
  - docs/00-project-brief.md
  - docs/01-current-workflow-audit.md
  - docs/02-target-architecture.md
  - docs/04-data-and-api-contract.md
  - docs/09-obsidian-vault-structure.md
Last Updated: 2026-06-27
---

# Glossary

## Action ID

Stable identifier for a proposed action, such as `ACT-1001`. Required for safe approval.

## Agent Memory

Operational knowledge used by AutOps to improve future diagnosis and recommendations.

## Approval Queue

Dashboard surface where pending modifying actions wait for human approval or denial.

## Audit Trail

Persistent record of important operational events, decisions, commands, and verification outcomes.

## Claude

Execution agent used for planning, design, coding, documentation, or review work.

## Codex

Execution agent used for repository-aware coding, docs, inspection, and implementation work.

## Command Router

n8n workflow logic that classifies operator commands and routes them to AI, logs, approvals, replies, or future handlers.

## Discord Webhook

Input surface for Discord-originated AutOps commands and alerts. Exact webhook URLs must not be stored in the vault.

## Deployment

Process of releasing a service version. Deployment automation is roadmap-only at this stage.

## Graphify

AI/code graph layer for understanding dependencies between code, workflows, APIs, services, and agents.

## n8n

Automation engine that orchestrates AutOps workflows.

## Obsidian Vault

The project brain. For this repo, open `docs/` as the vault root.

## Pending Action

A proposed modifying action waiting for approval, denial, expiry, execution, or verification.

## Rollback

Operational action that returns a service to a previous known-good state.

## Runbook

Controlled operational procedure with pre-checks, command templates, post-checks, and rollback strategy.

## Service Registry

Living inventory of services, containers, URLs, dependencies, owners, and operational notes.

## Unified Input Gateway

Target n8n layer that normalizes Discord, dashboard, and chat input into one internal shape.

## Source Notes

Terms are extracted from all formal docs and vault structure.

