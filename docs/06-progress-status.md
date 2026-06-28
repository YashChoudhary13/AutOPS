# Progress Status

Status labels:

- Built: verified in current workflow or this repo.
- Partial: foundational pieces exist, but the capability is incomplete.
- Aspirational: described in specs, not yet implemented.

## Source and Documentation

| Capability | Status | Notes |
| --- | --- | --- |
| Source artifacts preserved in repo | Built | Original JSON and Markdown specs are in `docs/reference`. |
| Current workflow audit | Built | See `docs/01-current-workflow-audit.md`. |
| Target architecture docs | Built | See `docs/02-target-architecture.md`. |
| Frontend design/motion docs | Built | See `docs/03-frontend-design-and-motion.md`. |
| Engineering roadmap | Built | See `docs/05-engineering-roadmap.md`. |
| Improved broad GPT-5.5 prompt | Built | See `docs/07-gpt55-orchestration-prompt.md`. |

## Local Implementation

| Capability | Status | Notes |
| --- | --- | --- |
| JavaScript safety core | Built | `src/autops` contains command routing, action-ID validation, pending action state transitions, and deterministic command policy checks. |
| Safety core tests | Built | `npm test` runs Node's built-in test suite for the local primitives. |
| n8n action-ID main draft workflow | Partial | `workflows/autops-main.action-id-draft.json` is generated from the teammate workflow clone when present, with action-ID parsing, policy validation, and approval lifecycle Data Table updates. It is not imported or active. |
| n8n action-ID health-check draft workflow | Partial | `workflows/autops-health-check.action-id-draft.json` creates action-ID pending rows and Discord alert instructions. It is not imported or active. |
| n8n persistent action updates | Partial | The generated main draft adds Data Table update nodes for approved, denied, executed, and failed status transitions. Live import and table-column review are still required. |
| Dashboard/API integration of safety core | Aspirational | No dashboard app or `/api/autops/*` gateway exists yet. |

## n8n Workflow

| Capability | Status | Notes |
| --- | --- | --- |
| Discord webhook | Built | Current path is `/webhook/autops-discord`. |
| Chat trigger | Built | Directly connected to AI Agent. |
| AI Agent | Built | Uses OpenRouter model and system prompt. |
| Pinecone retrieval | Built | Retrieve-as-tool mode. |
| Simple memory | Built | Buffer memory connected to AI Agent. |
| HTTP website check tool | Built | Uses subworkflow tool. |
| Server SSH tool | Built | Uses `SSH_n8n_Server` subworkflow. |
| MikroTik router tool | Built | Uses `SSH_MikroTik_Router` subworkflow. |
| Command router | Partial | Only supports `!approve`, `!deny`, and `!logs`. |
| Pending action lookup | Partial | Live source uses one table and container-name matching; generated draft switches lookup to action IDs. |
| Approval execution | Partial | Live source can execute stored command; generated draft adds action IDs, RBAC-style role checks, expiry checks, policy validation, and status updates, but still lacks post-action verification. |
| Logs command | Partial | Executes `docker logs <container> --tail 20`; lacks service abstraction and line options. |
| Deny command | Partial | Generated draft persists denied status before replying; live workflow still needs import/review. |
| Dashboard webhook | Aspirational | Must add `/webhook/autops-dashboard`. |
| Unified input gateway | Aspirational | Needed for Discord/dashboard/chat parity. |
| Policy engine | Aspirational | Must be deterministic code before SSH. |
| Runbook executor | Aspirational | Needed before broad modifying operations. |
| Auto-verification | Aspirational | Needed after approved fixes. |
| Incident lifecycle | Aspirational | Requires incidents and incident events tables. |
| Audit trail | Aspirational | Requires audit events table. |
| AI memory write/review | Aspirational | Current Pinecone usage is retrieval only. |

## Dashboard

| Capability | Status | Notes |
| --- | --- | --- |
| Static dashboard prototype | Partial | `dashboard/` contains a dependency-free Overview surface for visual direction and pixel testing. |
| Next.js dashboard app | Aspirational | Not present in repo yet. |
| `/api/autops/*` gateway | Aspirational | Needed before browser integration. |
| Overview page | Aspirational | First MVP screen. |
| Services page | Aspirational | Needs service data model. |
| Service detail page | Aspirational | Needs logs, status, incidents, memory, runbooks. |
| Incidents page | Aspirational | Needs incident lifecycle. |
| Approvals page | Aspirational | Needs action IDs and persistent status. |
| Logs page | Aspirational | Can wire first to existing logs command. |
| Deployments | Aspirational | Later module. |
| Domains | Aspirational | Later module. |
| Storage/NAS | Aspirational | Later module. |
| Network/router | Aspirational | Router tool exists, dashboard module does not. |
| Runbooks page | Aspirational | Needs runbook table. |
| AI Memory page | Aspirational | Needs memory table and review flow. |
| Audit page | Aspirational | Needs audit table. |
| Settings | Aspirational | Needs auth/RBAC decisions. |

## Highest-Risk Gaps

1. Live n8n workflow still uses container names until the generated drafts are reviewed/imported.
2. Live SSH execution is not protected by the generated deterministic policy path until import.
3. Dashboard webhook and API gateway do not exist.
4. Specs describe many tables and flows that are not implemented.
5. Current workflow responses are Discord-message oriented, not structured dashboard JSON.
6. There is no persistent incident/audit lifecycle.

## Recommended Next Commit

Continue Phase 1 from the roadmap:

- Review/import the generated n8n action-ID main and health-check draft workflows.
- Upgrade `pending_actions` columns to match the generated drafts.
- Verify approve, deny, executed, and failed status transitions in n8n.
- Add a dedicated `audit_events` table after the pending-action lifecycle is stable.

That gives the project a safer foundation before adding the dashboard.
