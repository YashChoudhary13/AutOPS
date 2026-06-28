---
Status: Active
Source Docs:
  - docs/05-engineering-roadmap.md
  - docs/06-progress-status.md
Last Updated: 2026-06-27
---

# Roadmap

## Phase 0: Documentation and Vault Setup

- [x] Preserve source materials in `docs/reference`.
- [x] Document current workflow honestly.
- [x] Define target architecture.
- [x] Define frontend design and motion direction.
- [x] Define data/API contracts.
- [x] Create Obsidian vault structure under `docs/vault/`.
- [ ] Keep vault notes and formal docs synchronized as the project evolves.

## Phase 1: Dashboard Foundation

- [ ] Build app shell, navigation, top bar, and command palette.
- [ ] Create overview page.
- [ ] Create services list and service status cards.
- [ ] Create service detail page.
- [ ] Add realistic mock data shaped like the API contract.
- [ ] Clearly distinguish live-backed and mock/aspirational modules.

## Phase 2: API and n8n Integration

- [ ] Add browser-safe `/api/autops/*` gateway.
- [ ] Add workflow connector profiles for managed workflows and existing workflow adapters.
- [ ] Add integration profile metadata for user-provided AI, notification, infrastructure, knowledge, and workflow credentials.
- [ ] Add dashboard webhook in n8n.
- [ ] Add shared-secret verification for dashboard-to-n8n calls.
- [ ] Normalize Discord, dashboard, and chat inputs.
- [ ] Return structured JSON to dashboard callers.
- [ ] Preserve Discord messages for Discord-originated requests.

## Phase 3: DevOps Controls

- [ ] Move approvals from container names to action IDs. Draft generated; live import pending.
- [ ] Upgrade `pending_actions`. Draft columns generated; live table review pending.
- [ ] Add deterministic command policy validator. Local primitive and draft workflow path exist.
- [ ] Add container/service allowlists.
- [ ] Add approve/deny state transitions. Draft workflow updates generated.
- [ ] Add audit events. Current draft writes audit-shaped fields to `pending_actions`; dedicated audit table pending.
- [ ] Add runbook execution.
- [ ] Add auto-verification.

## Phase 4: Agent Memory and Graphify

- [ ] Add `ai_memory`.
- [ ] Retrieve memory before diagnosis.
- [ ] Create memory suggestions from resolved incidents.
- [ ] Require human verification for high-risk memory.
- [ ] Sync selected memory to Pinecone.
- [ ] Add Graphify/code graph indexing plan.

## Phase 5: Production Hardening

- [ ] Dashboard authentication.
- [ ] Role-based access control.
- [ ] Webhook secret verification.
- [ ] Command allowlist.
- [ ] Secret masking.
- [ ] Router command restrictions.
- [ ] Deployment, domain, storage, and network modules.
- [ ] Audit retention policy.

## Source Notes

This roadmap reorganizes the formal engineering roadmap into the phase names requested for the vault.
