---
Status: Active
Source Docs:
  - README.md
  - docs/README.md
  - docs/09-obsidian-vault-structure.md
Last Updated: 2026-06-27
---

# Source Material Index

## README.md

Contains:

- Project hub.
- Reading order.
- Source material list.
- Ground truth rule.

Vault notes populated:

- [[Home]]
- [[Project Map]]
- [[Service Registry]]

Remaining unresolved information:

- None; README is an index, not detailed implementation source.

## docs/00-project-brief.md

Contains:

- Product vision.
- Current reality.
- Source hierarchy.
- Product north star.
- Implementation posture.

Vault notes populated:

- [[Product Vision]]
- [[Home]]
- [[Project Map]]
- [[Glossary]]

Remaining unresolved information:

- Exact MVP roles and user model.

## docs/01-current-workflow-audit.md

Contains:

- Current n8n workflow metadata.
- Inputs.
- AI Agent/tools.
- Command router behavior.
- Pending action validation.
- Execution paths.
- Discord replies.
- Major gaps.

Vault notes populated:

- [[Current Workflow Summary]]
- [[Workflow Backlog]]
- [[Discord Integration]]
- [[Open Questions]]

Remaining unresolved information:

- Exact implementation changes needed inside n8n.
- Migration details for pending actions.

## docs/02-target-architecture.md

Contains:

- Target architecture.
- Runtime surfaces.
- Unified input shape.
- Command model.
- Safety boundary.
- Incident lifecycle.
- Data boundary.

Vault notes populated:

- [[System Architecture]]
- [[Data Flow]]
- [[Safety and Permissions Model]]
- [[Service Registry]]

Remaining unresolved information:

- Durable storage choice.
- Auth/RBAC implementation.

## docs/03-frontend-design-and-motion.md

Contains:

- Product feeling.
- Design direction.
- Component taste.
- Motion system.
- Page direction.
- Copy voice.

Vault notes populated:

- [[Design Direction]]
- [[Dashboard UX Blueprint]]
- [[Motion System]]

Remaining unresolved information:

- Exact component library decisions.
- Final UI implementation.

## docs/04-data-and-api-contract.md

Contains:

- Core types.
- Target tables.
- API routes.
- Command request/response examples.
- Error format.
- API gateway responsibilities.

Vault notes populated:

- [[API Contracts]]
- [[Command Router Spec]]
- [[Approval Rules]]
- [[Audit Trail]]

Remaining unresolved information:

- Which storage layer owns target tables.
- Exact live response schemas.

## docs/05-engineering-roadmap.md

Contains:

- Implementation phases.
- Backend safety foundation.
- Unified input gateway.
- Dashboard MVP.
- Runbooks/verification.
- AI memory.
- Expanded control plane.
- Security workstream.

Vault notes populated:

- [[Roadmap]]
- [[Feature Backlog]]
- [[Current Focus]]
- [[Release Log]]

Remaining unresolved information:

- Timeline and ownership.

## docs/06-progress-status.md

Contains:

- Built/Partial/Aspirational status.
- Highest-risk gaps.
- Recommended next commit.

Vault notes populated:

- [[Current Focus]]
- [[Change Journal]]
- [[Agent Session Log]]

Remaining unresolved information:

- None; this is a status snapshot.

## docs/07-gpt55-orchestration-prompt.md

Contains:

- Broad orchestration prompt.
- Current-vs-roadmap framing.
- Backend/frontend priorities.
- Design and safety guidance.

Vault notes populated:

- [[Agent Operating Manual]]
- [[Claude Prompt Library]]
- [[Codex Prompt Library]]

Remaining unresolved information:

- Tool-specific prompts can expand as implementation begins.

## docs/08-agent-handoff-guide.md

Contains:

- Reading order.
- Do-not-assume list.
- Current ground truth summary.
- Best next engineering move.
- Frontend/backend direction.
- Documentation rule.

Vault notes populated:

- [[Agent Operating Manual]]
- [[Agent Session Log]]
- [[Source Material Index]]

Remaining unresolved information:

- None.

## docs/09-obsidian-vault-structure.md

Contains:

- Vault root and structure.
- Tool model.
- Folder responsibilities.
- Usage flow.
- Integration rule.

Vault notes populated:

- [[Home]]
- [[Project Map]]
- [[Source Material Index]]

Remaining unresolved information:

- None.

## docs/reference

Contains:

- Current n8n workflow export.
- Original dashboard spec.
- Original workflow implementation spec.
- Original frontend prompt.
- Interrupted chat context.

Vault notes populated:

- Indirectly through formal docs that analyzed these references.

Remaining unresolved information:

- Future agents should re-check reference files when implementation details matter.

## Old code/AutOps

Contains:

- Teammate-provided AutOps repository clone.
- Static marketing frontend.
- Docker Compose stack.
- n8n workflow exports for main Discord workflow, health check, website checker, SSH subworkflows, router subworkflow, and data ingestion.

Vault notes populated:

- [[Existing Workflow Repo]]
- [[Workflow Backlog]]
- [[Current Focus]]

Remaining unresolved information:

- Whether generated draft workflows have been imported into n8n.
- Whether the nested repo should remain as a reference clone or become part of the main project structure.
