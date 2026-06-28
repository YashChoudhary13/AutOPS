---
Status: Active
Source Docs:
  - Old code/AutOps/README.md
  - Old code/AutOps/docker-compose.yml
  - Old code/AutOps/n8n Workflows/*.json
Last Updated: 2026-06-27
---

# Existing Workflow Repo

The teammate-provided repository is cloned under:

```text
Old code/AutOps
```

It should be treated as the existing Discord-first AutOps implementation. Avoid editing it directly unless the task explicitly asks for that. Generated migration artifacts live under this repo's `workflows/` folder instead.

## What It Contains

- Static marketing frontend under `Old code/AutOps/Frontend`.
- Docker Compose stack with n8n, nginx, certbot, website, API, monitor, and Discord bot services.
- n8n workflow exports under `Old code/AutOps/n8n Workflows`.

## n8n Workflow Exports

| Workflow | Status in export | Role |
| --- | --- | --- |
| `AutOps Main (1).json` | Active | Discord/chat command handling, AI Agent, approvals, logs, SSH/tool routing. |
| `AutOps Health Check (1).json` | Active | Scheduled container health checks, pending action creation, Discord alerting. |
| `Website Checker.json` | Active | Subworkflow used by the AI tool to check URLs. |
| `SSH_n8n_Server.json` | Active | Subworkflow used to execute server SSH commands. |
| `SSH_MikroTik_Router.json` | Inactive | Router SSH subworkflow used only for explicit router requests. |
| `Data Ingestion.json` | Inactive | Knowledge ingestion workflow for vector retrieval. |

## Integration Decision

The action-ID draft generator now prefers:

```text
Old code/AutOps/n8n Workflows/AutOps Main (1).json
Old code/AutOps/n8n Workflows/AutOps Health Check (1).json
```

Generated outputs:

```text
workflows/autops-main.action-id-draft.json
workflows/autops-health-check.action-id-draft.json
```

The main draft now adds action-ID validation, deterministic command policy checks, and `pending_actions` updates for approved, denied, executed, and failed states. The health-check draft creates the matching action-ID pending rows and Discord approval instructions.

Guard commands:

```text
npm run check:n8n-import
npm run check:n8n-scope
npm run prepare:n8n-import
```

The import package is written to:

```text
artifacts/n8n-import/
```

Tracked source snapshots:

```text
workflows/source/teammate/
```

## Important Current Gap

Main approval and health-check action creation must migrate together:

- Health Check creates `pending_actions` rows and Discord alert instructions.
- Main approves/denies actions from Discord commands.

If Main requires action IDs but Health Check still writes container-name rows, approvals will fail. The generated drafts now update both sides.

## Sensitive Values

Some old workflow exports include concrete channel IDs, webhook paths, hostnames, or operational values. Do not copy those into vault notes. Keep this inventory sanitized.

## Related Notes

- [[Current Workflow Summary]]
- [[Command Router Spec]]
- [[Workflow Backlog]]
- [[Approval Rules]]
