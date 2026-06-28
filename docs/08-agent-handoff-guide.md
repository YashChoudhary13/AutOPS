# Agent Handoff Guide

This guide is for any future AI agent or engineer entering the repo cold.

## First Reading Order

1. `README.md`
2. `docs/00-project-brief.md`
3. `docs/01-current-workflow-audit.md`
4. `docs/06-progress-status.md`
5. `docs/05-engineering-roadmap.md`
6. The relevant source file in `docs/reference`

## Do Not Assume

Do not assume these exist until you verify them in code or n8n:

- Dashboard app.
- Dashboard webhook.
- API routes.
- Services table.
- Incidents table.
- Audit table.
- Runbooks table.
- AI memory write path.
- Deployment/domain/storage modules.
- Action-ID approvals.
- Policy engine.
- Auto-verification.

Most of these are roadmap items.

## Key Product Decision Already Made

Keep the full vision as the roadmap, but mark status honestly. Do not shrink AutOps to the current workflow. Do not document the aspirational specs as built reality.

## Current Ground Truth Summary

The n8n workflow currently:

- Receives Discord messages at `/webhook/autops-discord`.
- Normalizes `body.content` into `chatInput`.
- Routes `!approve`, `!deny`, and `!logs`.
- Sends other messages to AI Agent.
- Uses Pinecone retrieval and SSH/router/HTTP subworkflow tools.
- Looks up pending actions by container name.
- Executes stored commands through an SSH subworkflow after approval route.
- Replies to Discord.

## Best Next Engineering Move

The next safest implementation move is backend Phase 1:

1. Introduce stable action IDs.
2. Upgrade `pending_actions`.
3. Add deterministic command policy validation.
4. Persist action status transitions.
5. Add minimal audit logging.

This should happen before making the dashboard capable of modifying infrastructure.

## Frontend Direction

When building the dashboard:

- Build the app experience first, not a landing page.
- Use realistic mock data while backend endpoints are missing.
- Create a browser-safe `/api/autops/*` layer.
- Keep the UI futuristic through purposeful motion and live operational feedback, not decorative effects.
- Make approval surfaces clear and serious.
- Avoid claiming live integrations are complete unless they are actually wired.

## Backend Direction

When editing n8n:

- Preserve existing working Discord behavior unless intentionally replacing it.
- Normalize all sources into one internal schema.
- Treat AI output as advisory.
- Validate all commands deterministically before SSH.
- Keep high-risk router, firewall, database, secret, and destructive filesystem operations behind explicit owner approval or blocked by default.

## Documentation Rule

Every new major capability should update:

- `docs/06-progress-status.md`
- `docs/05-engineering-roadmap.md`
- Any affected architecture/API/design doc

If implementation diverges from the docs, update the docs in the same change.

