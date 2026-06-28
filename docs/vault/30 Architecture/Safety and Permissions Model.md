---
Status: Active
Source Docs:
  - docs/02-target-architecture.md
  - docs/05-engineering-roadmap.md
  - docs/08-agent-handoff-guide.md
Last Updated: 2026-06-27
---

# Safety and Permissions Model

## Core Rule

The AI is advisory. Deterministic workflow code decides whether commands can execute.

## Role-Based Access

Target roles are not finalized. Suggested starting model:

- Viewer: read-only dashboard access.
- Operator: can run read-only diagnostics and request actions.
- Admin: can approve medium-risk actions.
- Owner: can approve high-risk actions.

Open question: exact role model for MVP.

## Dangerous Command Protection

Commands should be classified before execution:

- Read-only: allowed after target allowlist validation.
- Medium-risk: requires pending action and approval.
- High-risk: requires owner approval and stronger confirmation.
- Blocked: never execute from AutOps.

## Approval Requirements

Approval should use stable action IDs, not container names.

Every approval should include:

- Action ID.
- Service and container.
- Exact command.
- Reason.
- Risk.
- Requester.
- Approver.
- Expiry.
- Expected verification.

## Audit Logging

Log:

- Diagnosis requested.
- Action proposed.
- Action approved.
- Action denied.
- Command executed.
- Verification passed or failed.
- Incident resolved.
- Memory created or verified.

## Secret Handling

- Do not store secrets in vault notes.
- Do not expose raw n8n URLs to the browser.
- Do not log tokens, private keys, credentials, or webhook secrets.
- Mask sensitive environment variables.

## Safe Defaults

- No raw arbitrary SSH from the frontend.
- No AI-direct modifying infrastructure commands.
- Router commands require explicit request and high-trust role.
- Block unknown commands by default.
- Expire pending actions.

## Human-In-The-Loop Rules

- AI can recommend.
- Policy engine validates.
- Human approves modifying actions.
- Runbooks execute approved actions.
- Verification determines whether the incident is resolved.

## Source Notes

This note consolidates safety guidance from target architecture, roadmap, and handoff docs.

