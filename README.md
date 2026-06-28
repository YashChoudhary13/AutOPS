# AutOps Documentation Hub

AutOps is an AI-powered DevOps command center. The near-term product is a dashboard and n8n backend that lets a small team inspect services, diagnose incidents, propose safe fixes, approve actions, and preserve operational memory.

This repo currently contains the documentation and source references needed for a future engineer or AI agent to continue the project without prior chat context.

## Start Here

1. [Project Brief](docs/00-project-brief.md) - product intent, source hierarchy, and the most important reality check.
2. [Current Workflow Audit](docs/01-current-workflow-audit.md) - what the exported n8n workflow actually does today.
3. [Target Architecture](docs/02-target-architecture.md) - desired dashboard/backend architecture.
4. [Frontend Design and Motion](docs/03-frontend-design-and-motion.md) - visual, UX, and interaction direction.
5. [Data and API Contract](docs/04-data-and-api-contract.md) - target data model and API surfaces.
6. [Engineering Roadmap](docs/05-engineering-roadmap.md) - phased implementation plan.
7. [Progress Status](docs/06-progress-status.md) - Built / Partial / Aspirational ledger.
8. [GPT-5.5 Orchestration Prompt](docs/07-gpt55-orchestration-prompt.md) - improved broad prompt for future agents.
9. [Agent Handoff Guide](docs/08-agent-handoff-guide.md) - how a fresh agent should approach the project.
10. [Obsidian Vault Structure](docs/09-obsidian-vault-structure.md) - project brain layout and usage flow.
11. [Dashboard Workflow Compatibility](docs/10-dashboard-workflow-compatibility.md) - how the dashboard connects to fresh or existing n8n workflows through profiles/adapters.
12. [Credential and Integration Model](docs/11-credential-and-integration-model.md) - how users bring their own AI, Discord/Telegram, SSH, and knowledge-store credentials safely.

## Obsidian Vault

Open [docs](docs) in Obsidian. The top-level docs are polished handoff material, and [docs/vault](docs/vault) is the living project brain for decisions, rough thinking, agent sessions, Graphify/code graph notes, n8n workflow notes, and Git/project history.

## Development

The repo now includes a small zero-dependency JavaScript safety core for Phase 1 backend work.

Run tests:

```text
npm test
```

Generate the n8n action-ID approval draft:

```text
npm run build:n8n-draft
```

Check whether the generated n8n drafts are ready for inactive import review:

```text
npm run check:n8n-import
npm run check:n8n-scope
npm run prepare:n8n-import
```

Run the static dashboard prototype:

```text
python3 -m http.server 4173 --directory dashboard
```

## Source Materials

The original supplied materials are stored in [docs/reference](docs/reference):

- [autops-main.n8n.json](docs/reference/autops-main.n8n.json) - current n8n workflow export and ground truth.
- [AUTOPS_DASHBOARD_FEATURE_SPEC.md](docs/reference/AUTOPS_DASHBOARD_FEATURE_SPEC.md) - dashboard feature vision.
- [AUTOPS_WORKFLOW_IMPLEMENTATION_SPEC.md](docs/reference/AUTOPS_WORKFLOW_IMPLEMENTATION_SPEC.md) - target backend/workflow implementation spec.
- [AUTOPS_FRONTEND_CLAUDE_PROMPT.md](docs/reference/AUTOPS_FRONTEND_CLAUDE_PROMPT.md) - original frontend build prompt.
- [interrupted-chat-context.txt](docs/reference/interrupted-chat-context.txt) - recovered context from the interrupted conversation.

## Ground Truth Rule

Treat the n8n JSON as the source of truth for what exists. Treat the Markdown specs as product direction and roadmap unless a claim is verified in the JSON or implementation.
