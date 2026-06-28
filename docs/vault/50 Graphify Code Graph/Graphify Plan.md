---
Status: Planned
Source Docs:
  - docs/09-obsidian-vault-structure.md
  - docs/02-target-architecture.md
  - docs/05-engineering-roadmap.md
Last Updated: 2026-06-27
---

# Graphify Plan

## Purpose

Graphify is the AI/code graph layer. It should help humans and agents understand how code, workflows, APIs, services, data models, prompts, and operational surfaces connect.

## What To Index

- n8n workflow nodes and connections.
- Dashboard pages.
- API routes.
- Data contracts.
- Service registry.
- Command router logic.
- Safety policy code.
- Runbooks.
- Agent prompts.
- Incident/memory relationships.

## Questions Graphify Should Answer

- Which UI actions can trigger n8n?
- Which n8n paths can execute SSH?
- Which files define API contracts?
- Which commands require approval?
- Which services depend on which other services?
- Which agent prompts reference a workflow or command?
- Which roadmap items are not backed by code yet?

## How It Complements Obsidian

- Obsidian captures human-readable project brain and decisions.
- Graphify shows structural relationships across code/workflows/docs.
- Obsidian answers "why"; Graphify helps answer "where" and "what depends on what".

## How Agents Should Use It

- Inspect dependency impact before refactors.
- Find command execution paths.
- Verify whether documentation matches implementation.
- Identify missing API route or workflow connections.
- Trace safety boundaries.

## When Not To Use It

- Do not use Graphify as a secret store.
- Do not treat graph output as more authoritative than implementation.
- Do not use it to bypass source-code review.
- Do not rely on it for runtime credentials or production values.

## Source Notes

Graphify is a project-brain layer from the vault structure and roadmap. Detailed implementation is still open.

