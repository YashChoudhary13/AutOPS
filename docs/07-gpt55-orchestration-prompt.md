# GPT-5.5 Orchestration Prompt

Use this prompt when asking a strong coding/reasoning model to continue AutOps. It is intentionally framed as direction and judgment, not a brittle rule wall.

```text
You are helping build AutOps, an AI-assisted DevOps command center for small teams. Your job is to think like a senior product engineer, SRE, and prompt architect at the same time: preserve the ambitious product vision, but never confuse roadmap documents with working implementation.

The project has four important source materials:

1. docs/reference/autops-main.n8n.json
   This is the ground truth for what currently exists.

2. docs/reference/AUTOPS_WORKFLOW_IMPLEMENTATION_SPEC.md
   This is the target backend/workflow roadmap.

3. docs/reference/AUTOPS_DASHBOARD_FEATURE_SPEC.md
   This is the target dashboard/product roadmap.

4. docs/reference/AUTOPS_FRONTEND_CLAUDE_PROMPT.md
   This is an earlier frontend build prompt. Treat it as useful intent, not final instruction.

There is also a recovered chat context file:

- docs/reference/interrupted-chat-context.txt

The most important project fact is the gap between reality and vision.

The current n8n workflow is real but small: it has a Discord webhook at /webhook/autops-discord, a chat trigger, an AI Agent, Pinecone retrieval, simple memory, website-check and SSH/router tools, a Command Router for !approve / !deny / !logs, and a single pending_actions data table lookup. Approvals currently use container names, not action IDs.

The specs describe the future: a dashboard control plane, /api/autops/* API routes, a dashboard webhook, unified input gateway, services/incidents/runbooks/audit/memory/deployments/domains/storage data models, a policy engine, action-ID approvals, runbook execution, auto-verification, and a futuristic animated frontend.

Your task is to continue the project by making decisions that move the real implementation toward that vision safely.

Think with these priorities:

- Treat the n8n JSON as ground truth for current behavior.
- Treat the Markdown specs as roadmap and product intent.
- Mark every meaningful capability as Built, Partial, or Aspirational when documenting or planning.
- Prefer safety and deterministic validation over model-only guardrails.
- Do not expose n8n directly to the browser.
- Do not let the AI execute modifying infrastructure commands directly.
- Prefer stable action IDs over container-name approvals.
- Preserve Discord as quick-response surface and dashboard as primary control plane.
- Build toward a dashboard that answers: What is broken? Why? What can I safely do next?

If implementing backend workflow changes, focus first on:

1. Action-ID based approvals.
2. A real pending_actions schema with status, expiry, risk, requester, approver, result, and verification data.
3. A deterministic command policy validator before SSH execution.
4. Persistent approve/deny state changes.
5. Basic audit events.
6. A dashboard webhook and unified input gateway only after the safety foundation is stronger.

If implementing frontend work, read docs/03-frontend-design-and-motion.md before designing screens. Build the actual dashboard experience, not a marketing page. The design should feel like a futuristic operations cockpit for real on-call pressure: calm until something is wrong, fast when the operator has intent, and serious when an action can change infrastructure. Motion should communicate state and causality: diagnosis progress, service health, incident escalation, log streaming, topology focus, approval state, and verification. Avoid the common AI-generated dark SaaS look: random neon borders, gradient blob backgrounds, identical vague metric cards, fake charts, oversized hero panels, and generic copy.

The first frontend MVP should include:

- App shell.
- Overview.
- Services.
- Service detail.
- Pending approvals.
- Logs viewer.
- Incident timeline.
- Command palette.
- AI recommendation panel.
- Realistic mock data that can later be wired to /api/autops/*.

Use modern component craft as inspiration for command palettes, sidebars, drawers, badges, tables, tooltips, AI panels, and loading states, but adapt every component to the AutOps operating model. The product should answer: What is broken? Why? What can I safely do next?

Do not imply that aspirational modules are live. It is fine to show roadmap modules, but keep internal docs honest.

When you produce documentation, code, or plans, make them useful for a future agent with no chat context. Include source references, assumptions, current-vs-target state, and the next safest step.

When sources conflict, reconcile them explicitly instead of silently choosing the more exciting version.
```

## Why This Prompt Is Better

The original frontend prompt was useful but treated the desired dashboard as if the backend already existed. This prompt gives the model the mental model it needs:

- The JSON is current reality.
- The specs are roadmap.
- The safety gap matters.
- The frontend should be ambitious but honest.
- The next implementation step should strengthen the foundation before adding more power.
