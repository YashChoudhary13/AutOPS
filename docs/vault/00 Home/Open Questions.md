---
Status: Active
Source Docs:
  - docs/00-project-brief.md
  - docs/01-current-workflow-audit.md
  - docs/02-target-architecture.md
  - docs/04-data-and-api-contract.md
  - docs/05-engineering-roadmap.md
  - docs/06-progress-status.md
Last Updated: 2026-06-27
---

# Open Questions

## Product

- Should the first public demo optimize for hackathon storytelling or production-grade safety?
- Which user roles are required for MVP: owner, admin, operator, viewer?
- How visible should Aspirational modules be in the dashboard before backend support exists?

## Frontend

- Should the first dashboard prototype be mock-only or partially wired to live n8n endpoints?
- Which screens must have meaningful motion on day one?
- What should the UI show when a capability is roadmap-only?

## Architecture

- Where should durable operational data live first: n8n Data Tables, Postgres, app database, or another store?
- Should the Next.js API gateway read directly from a database or only proxy n8n at first?
- What is the long-term boundary between n8n workflow state and application state?

## n8n Workflow

- What is the safest migration path from container-name approvals to action-ID approvals?
- How should existing pending action rows be migrated?
- Which n8n nodes should own incident creation, audit logging, and verification?
- How should source-aware responses work for Discord vs dashboard?

## API / Data Contracts

- Which API routes should be live first vs backed by mock data?
- What is the exact schema for pending actions in MVP?
- How should command responses represent partial failures?
- How should logs be paginated, truncated, or searched?

## Security / Permissions

- Which commands are read-only, approval-required, owner-only, or blocked?
- How should dashboard authentication be implemented?
- What is the minimum role model for approvals?
- How should webhook secret verification be handled without exposing sensitive values in docs?

## Deployment / Operations

- Which services and containers exist on the real server?
- Which deployment flow should MVP support first?
- What verification checks prove a restart, deploy, rollback, or URL assignment worked?
- What retention policy should audit logs use?

## Agents / Memory

- Which memory entries can be AI-generated, and which require human verification?
- When should Pinecone be updated from structured memory?
- What should Graphify index first?
- How should Codex/Claude hand off context across sessions?

## Source Notes

These questions are inferred from gaps and roadmap items in the source docs. They are not new product commitments.

