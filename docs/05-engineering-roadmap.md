# Engineering Roadmap

This roadmap keeps the full AutOps vision while ordering the work so each phase produces something demonstrable and safer than the previous one.

## Phase 0 - Documentation and Source Baseline

Status: Built in this repo.

Deliverables:

- Preserve supplied source materials in `docs/reference`.
- Document the current workflow honestly.
- Define target architecture.
- Define frontend design and motion direction.
- Define data/API contracts.
- Define implementation roadmap and handoff prompt.

## Phase 1 - Backend Safety Foundation

Goal: make the current Discord workflow safer and less ambiguous before adding dashboard control.

Tasks:

1. Update approval format from `!approve <container>` to `!approve <action_id>`.
2. Extend `pending_actions` to store stable IDs, status, expiry, requester, approver, risk, and verification output.
3. Add a deterministic command policy validator before any SSH execution.
4. Add container/service allowlists.
5. Add denial and approval state updates to the table.
6. Add basic audit events for proposed, approved, denied, executed, and failed actions.

Exit criteria:

- Two pending actions for the same container can be handled independently.
- A blocked command cannot reach SSH even if the AI proposes it.
- Discord approval/denial changes persistent action state.

## Phase 2 - Unified Input Gateway

Goal: support Discord, dashboard, and chat through the same normalized internal shape.

Tasks:

1. Add workflow connector profiles so the dashboard can target either a generated AutOps workflow or an upgraded existing workflow.
2. Add integration profile metadata for AI provider, notification, infrastructure, knowledge, and workflow credentials.
3. Add `POST /webhook/autops-dashboard`.
4. Verify a dashboard-to-workflow shared secret before command routing.
5. Normalize dashboard payloads.
6. Normalize Discord payloads with `source`, `user_id`, `user_role`, `sessionId`, `channel_id`, `request_id`, and `received_at`.
7. Replace the current route-specific assumptions with source-aware responses.
8. Return structured JSON to dashboard callers.
9. Continue posting Discord messages for Discord-originated requests.

Exit criteria:

- `!diagnose website` can be triggered from dashboard payloads.
- Dashboard receives JSON.
- Discord receives messages.
- The command router does not care which surface initiated the request.
- The dashboard can swap between a managed workflow profile and an existing-workflow profile without frontend changes.
- Missing optional integrations disable their related UI capabilities instead of breaking the dashboard.

## Phase 3 - Core Data Model

Goal: create durable operational state.

Tasks:

1. Add `services`.
2. Add `incidents`.
3. Add `incident_events`.
4. Upgrade `pending_actions`.
5. Add `audit_events`.
6. Seed initial services from known containers and Pinecone knowledge.
7. Create service profile loading before diagnosis.

Exit criteria:

- Services are discoverable by stable IDs.
- Diagnoses can create or update incidents.
- Incident timelines are persisted.
- Audit events exist for safety-sensitive actions.

## Phase 4 - Dashboard MVP

Goal: create a working dashboard with realistic mock data first, then wire core endpoints.

Build order:

1. App shell, navigation, top bar, and command palette.
2. Overview page.
3. Service cards and service list.
4. Pending approvals.
5. Service detail page.
6. Logs viewer.
7. Incident detail page and timeline.
8. Approve/deny buttons.
9. AI recommendation panel.

Exit criteria:

- Dashboard can show current state.
- Dashboard can call `POST /api/autops/command`.
- Dashboard can approve/deny by `action_id`.
- UI clearly distinguishes live-backed vs mock/aspirational modules during development.

## Phase 5 - Runbooks and Verification

Goal: shift modifying operations from ad hoc commands to controlled runbooks.

Tasks:

1. Add `runbooks`.
2. Define restart, logs, status, backup, deploy, rollback, SSL renew, and URL assignment runbooks.
3. Add pre-checks.
4. Add command templates.
5. Add post-check verification.
6. Store verification JSON on actions.
7. Update incidents based on verification result.

Exit criteria:

- Approved fixes execute through runbooks.
- Every modifying action has post-action verification.
- Failed verification keeps the incident active or escalates it.

## Phase 6 - AI Memory

Goal: make AutOps learn from resolved incidents without blindly trusting generated knowledge.

Tasks:

1. Add `ai_memory`.
2. Retrieve service memory before diagnosis.
3. Create memory suggestions from resolved incidents.
4. Require human verification for high-risk memory.
5. Sync verified or selected memory to Pinecone.
6. Add memory search and verification UI.

Exit criteria:

- Operators can ask what happened last time.
- Similar incidents can influence diagnosis.
- Memory has source, confidence, and verification state.

## Phase 7 - Expanded Control Plane

Goal: grow from incident response to full small-team operations.

Modules:

- Deployments.
- Domains and URLs.
- Storage, backups, and NAS.
- Network and router.
- Runbook library.
- Audit exploration.
- Settings and roles.

Exit criteria:

- Each module has data, API route, UI, safety model, and audit behavior.
- High-risk actions require owner-level approval.

## Security Workstream

This workstream cuts across all phases:

- Dashboard authentication.
- Role-based access control.
- Webhook secret verification.
- Command allowlist.
- Container and service allowlists.
- Action expiry.
- Audit logging.
- Secret masking.
- No raw arbitrary SSH from frontend.
- Router commands require explicit request and high-trust role.
