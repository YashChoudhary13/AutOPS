---
Status: Active
Source Docs:
  - docs/00-project-brief.md
  - docs/06-progress-status.md
  - docs/08-agent-handoff-guide.md
  - docs/09-obsidian-vault-structure.md
Last Updated: 2026-06-27
---

# Decision Log

Use [[Decision Template]] for new decisions.

## 2026-06-27 - Treat n8n JSON as current ground truth

Status: Accepted

### Context

The Markdown specs describe a much larger platform than the current n8n workflow implements.

### Decision

Use the n8n JSON as the source of truth for current behavior. Treat Markdown specs as roadmap and product intent unless verified in implementation.

### Reasoning

This prevents agents from documenting aspirational capabilities as built reality.

### Consequences

All notes and implementation plans should distinguish Built, Partial, and Aspirational capabilities.

### Source Docs

- `00-project-brief.md`
- `01-current-workflow-audit.md`
- `06-progress-status.md`

## 2026-06-27 - Keep full vision, mark status honestly

Status: Accepted

### Context

The project vision includes dashboard, memory, deployments, domains, storage, network, runbooks, and audit flows that are not yet implemented.

### Decision

Keep the full product vision as roadmap, but label current implementation status honestly.

### Reasoning

The project should remain ambitious without misleading future agents.

### Consequences

Roadmap notes can include future modules, but live capability claims must be verified.

### Source Docs

- `00-project-brief.md`
- `06-progress-status.md`

## 2026-06-27 - Obsidian vault root is docs

Status: Accepted

### Context

The project needs both polished handoff docs and living project-memory notes.

### Decision

Open `docs/` as the Obsidian vault root. Keep polished docs at top-level `docs/*.md` and living notes under `docs/vault/`.

### Reasoning

This makes the formal docs and project brain part of one Obsidian graph.

### Consequences

Vault links should work from the `docs/` root. When durable knowledge changes, update both the living note and relevant formal doc.

### Source Docs

- `09-obsidian-vault-structure.md`

## 2026-06-27 - Backend safety foundation comes before dashboard control

Status: Accepted

### Context

The current workflow can execute stored commands after container-name approval, but it lacks action IDs, RBAC, expiry, audit, and deterministic command validation.

### Decision

Prioritize action-ID approvals, `pending_actions` upgrade, command policy validation, persistent approval state, and audit events before broad dashboard control.

### Reasoning

Dashboard control should not expand modifying power until approval and validation are safer.

### Consequences

Dashboard MVP may begin with mock data, but live modifying operations should wait for safety foundations.

### Source Docs

- `05-engineering-roadmap.md`
- `06-progress-status.md`
- `08-agent-handoff-guide.md`

