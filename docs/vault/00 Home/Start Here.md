---
type: home
status: active
tags:
  - autops
  - project-brain
---

# Start Here

This note is the home page for the living brain inside the AutOps docs vault.

Open the parent `docs/` folder in Obsidian. Use top-level docs for polished handoff context and `vault/` notes for connected project thinking.

Canonical command center: [[Home]].

## Core Links

- [[AutOps Map]]
- [[Home]]
- [[Project Map]]
- [[Formal Docs Map]]
- [[Open Questions]]
- [[vault/10 Product Brain/Product Vision]]
- [[vault/10 Product Brain/Roadmap]]
- [[vault/20 Design/Design Taste Guide]]
- [[vault/30 Architecture/System Architecture]]
- [[vault/40 n8n Automation Engine/n8n Current Workflow]]
- [[vault/50 Graphify Code Graph/Graphify Index]]
- [[vault/60 Execution Agents/Agent Operating Manual]]
- [[vault/70 Git Version History/Git Strategy]]

## Source of Truth Split

- `docs/` is the Obsidian vault root.
- Top-level `docs/*.md` files are polished documentation and agent handoff.
- `docs/vault/` is for living thinking and project memory.
- Git is for version history and implementation record.
- n8n is for workflow execution.
- Graphify is for code/system graph visibility.
- Codex and Claude are execution agents.

## Current Ground Truth

The current n8n workflow is real but small. It has Discord input, AI Agent, Pinecone retrieval, SSH/router/HTTP tools, `!approve`, `!deny`, `!logs`, and one `pending_actions` lookup.

The dashboard, action-ID approvals, policy engine, incident lifecycle, audit trail, and memory write flow are roadmap items.

## Daily Use

1. Capture rough notes in [[Open Questions]] or the relevant folder.
2. Convert real decisions into [[vault/10 Product Brain/Decision Log]].
3. Capture agent work in [[vault/60 Execution Agents/Codex Session Log]].
4. Track implementation movement in [[vault/70 Git Version History/Change Journal]].
5. Promote stable knowledge into top-level `docs/*.md` when it becomes handoff-worthy.
