# Frontend Design and Motion

This is the taste document for AutOps. Its job is to keep the dashboard from becoming another AI-generated dark SaaS admin panel with glowing cards and fake charts.

AutOps should feel designed by someone who understands on-call pressure: calm until something is wrong, fast when the operator has intent, and serious when an action can change infrastructure.

## Product Feeling

AutOps is not a dashboard that happens to have AI. It is an operations cockpit where the AI is part of the workflow.

The first impression should be:

- This system is alive.
- I can understand the server at a glance.
- If something is risky, the interface will slow me down in the right way.
- If something is routine, the interface will get out of my way.

The vibe is:

- Mission control, not spaceship wallpaper.
- Premium developer tool, not crypto terminal.
- Dense and legible, not cluttered.
- Animated through state, not decoration.
- Futuristic, but believable enough to run production from.

## Taste References

Use these as taste anchors, not things to clone:

- Linear for restraint, spacing, command-first flow, and the feeling that every pixel has a job.
- Raycast for fast intent capture, keyboard-first control, and result previews.
- Datadog for operational density, service health, logs, traces, and incident seriousness.
- Vercel for deployment confidence and crisp status transitions.
- 21st.dev-style modern React component craft for polished dialogs, sidebars, command palettes, badges, tables, tabs, tooltips, and AI chat surfaces.

The danger is copying the surface style and missing the product behavior. AutOps needs taste plus operational clarity.

## Non-Negotiable UX Principle

Every screen must answer:

```text
What is broken? Why? What can I safely do next?
```

If a widget does not help answer that, remove it or push it into a secondary view.

## Anti-Generic Rules

Do not build:

- A landing page as the first screen.
- A grid of identical cards with vague metrics.
- Gradient blob backgrounds.
- Random neon borders around everything.
- Fake charts that do not affect decisions.
- A giant hero panel inside the dashboard.
- Over-rounded soft SaaS cards everywhere.
- AI chat as the entire product.
- Decorative animation that competes with alerts.
- Copy like "empower your DevOps workflow" or "unlock operational excellence".

Instead, make the product specific:

- Use real infrastructure nouns: container, action ID, incident, runbook, verification, audit, health check, route, volume.
- Show exact commands before approval.
- Show timestamps and elapsed durations.
- Show confidence only when it affects trust.
- Prefer one strong live system object over five generic stat cards.

## App Shape

Use an app shell designed for repeated daily use.

### Left Rail

The left rail should be narrow, persistent, and quiet.

Primary items:

- Overview
- Services
- Incidents
- Approvals
- Logs
- Runbooks
- Memory
- Deployments
- Domains
- Storage
- Network
- Audit
- Settings

Use icons with short labels. The active item should feel selected, not billboarded.

### Top Bar

The top bar is the command and environment layer.

Include:

- Environment/server selector.
- Global health chip.
- Last refresh time.
- Command palette trigger.
- Pending approvals indicator.
- User/session control.

The command palette should feel like the main input method, not a search box afterthought.

### Main Workspace

The main area should use a two-speed layout:

- Overview and incident views can be more visual.
- Logs, audit, services, and approvals should be denser and table-friendly.

Use full-width sections and structured panes. Avoid nesting cards inside cards.

### Right Context Panel

Use a right-side panel for the currently selected thing:

- Service quick view.
- Incident summary.
- AI diagnosis.
- Approval review.
- Log excerpt.
- Runbook detail.

This keeps the operator oriented without forcing full page navigation for every glance.

## Visual Language

### Color

Dark-first, but not black-on-neon.

Recommended base:

- Background: near-black charcoal with a slight blue/green temperature.
- Surfaces: layered graphite, not pure gray.
- Borders: low-contrast, visible only where they clarify structure.
- Text: off-white primary, muted gray secondary.

Semantic colors:

- Healthy: green, used sparingly.
- Degraded: amber.
- Down/critical: red.
- Unknown: slate.
- AI/recommendation: cyan or electric blue.
- Pending approval: violet or indigo as an accent only.

The page should not read as "purple dashboard". Purple can mark one class of object, not the whole product.

### Type

Typography should feel engineered and calm.

Use:

- Compact page titles.
- Clear section headers.
- Tabular numbers for metrics.
- Monospace for commands, IDs, logs, and technical values.
- Short labels over long marketing phrases.

Avoid:

- Huge display type inside operational screens.
- Negative letter spacing.
- Tiny low-contrast text for important values.

### Spacing

Spacing should be deliberate and slightly tight.

Use:

- 8px base spacing.
- 8px card radius or less.
- Tight vertical rhythm for repeated rows.
- More whitespace only around decision-heavy panels like approval review.

This should feel like a tool for people who scan, compare, and act.

### Cards

Use cards for repeated objects, not for every section.

Good card uses:

- Service status card.
- Incident card.
- Approval card.
- Runbook card.
- Memory item.

Bad card uses:

- A section wrapped in a card that contains more cards.
- Decorative cards whose only job is to make the page look full.
- Cards with one word, one icon, and no decision value.

## Component Taste

Modern component libraries and marketplaces such as 21st.dev are useful inspiration because they emphasize crafted React components and common product surfaces like command palettes, sidebars, dialogs, badges, tables, tabs, tooltips, AI chats, and loaders. Use that level of craft, but adapt every component to AutOps' actual operating model.

### Command Palette

The command palette is the product's nervous system.

It should:

- Open instantly.
- Understand natural language.
- Preview parsed intent before submission.
- Show target, command type, risk, and source.
- Route to the relevant page or panel after completion.
- Warn when a command could create a pending action.

Example command preview:

```text
diagnose website

Intent: Diagnose service
Target: Website
Risk: Read-only
Will run: HTTP check, Docker status, logs tail, memory lookup
```

For risky actions:

```text
restart website

Intent: Request restart
Target: Website container
Risk: Medium
Will create: Pending action ACT-1001
Requires: Human approval
```

### Approval Drawer

The approval drawer should feel like a cockpit checklist.

Required content:

- Action ID.
- Service and container.
- Exact command.
- Reason.
- Risk level.
- Requested by.
- Created time and expiry.
- Pre-checks.
- Expected post-check.
- Related incident.
- Approve and deny controls.

Design behavior:

- The exact command is always visible.
- Risk is shown with color, text, and hierarchy.
- Approval should require deliberate interaction.
- Denial should be easy and low-friction.
- After approval, the drawer becomes an execution timeline.

### AI Recommendation Panel

The AI panel should not feel like a chatbot pasted beside the dashboard.

It should show:

- Claim.
- Evidence.
- Confidence.
- Suggested next step.
- Whether the next step is read-only or approval-required.
- Memory used, if any.

Format:

```text
AutOps thinks the reverse proxy is returning 502 because the upstream container is not accepting connections.

Evidence
- HTTP check: 502 from public URL
- Docker: container is running
- Logs: upstream connection refused
- Memory: same pattern occurred after deploy on May 18

Next safe step
Request restart of website container
```

### Logs Viewer

Logs should feel technical and trustworthy.

Include:

- Monospace log stream.
- Severity highlighting.
- Timestamp alignment.
- Search within logs.
- Tail count selector.
- Copy selected lines.
- "Ask AutOps about this excerpt" action.

Do not over-style logs. Operators trust logs when they look like logs.

### Status Badges

Badges should be compact and semantic.

Use labels like:

- UP
- DOWN
- DEGRADED
- UNKNOWN
- PENDING
- APPROVED
- DENIED
- VERIFYING
- RESOLVED

Avoid playful language for serious operational states.

### Tables

Use tables whenever the user compares many things:

- Services.
- Actions.
- Incidents.
- Audit events.
- Deployments.
- Domains.

Tables should support:

- Sorting.
- Filtering.
- Row click to context panel.
- Compact status chips.
- Sticky headers where useful.

## Motion System

Motion should explain the system. It should never become the system.

### Motion Timing

Suggested defaults:

- Micro-interactions: 120-180ms.
- Drawer/panel transitions: 180-260ms.
- Command palette open: 120-160ms.
- Diagnosis step progression: event-driven, not fake timed.
- Incident state changes: 220-320ms with clear visual continuity.

Use easing that feels precise:

- Fast out, gentle settle.
- No bouncy effects for serious operational actions.
- No looping motion unless it represents live checking, streaming, or unresolved risk.

### Meaningful Motion Patterns

Use motion for:

- A service transitioning from unknown to checked.
- An incident escalating from warning to critical.
- A pending action becoming approved, executing, verifying, then resolved.
- Logs streaming into view.
- Dependency graph focusing on a selected service.
- AI diagnosis steps completing.
- Command palette result resolving into a panel or page.

Avoid:

- Constant animated backgrounds.
- Floating particles.
- Animated decorative orbs.
- Pulsing everything.
- Shimmer loaders after data is available.

### State Animation Examples

Service check:

```text
UNKNOWN -> CHECKING -> UP
```

Use a brief scanning line or progress edge during `CHECKING`, then settle into the status badge.

Approval:

```text
PENDING -> APPROVED -> EXECUTING -> VERIFYING -> RESOLVED
```

The UI should visually preserve the chain so the operator sees cause and effect.

Incident:

```text
DETECTED -> DIAGNOSED -> ACTION PROPOSED -> APPROVED -> VERIFIED -> RESOLVED
```

This should read as a timeline, not a toast storm.

## Page Direction

### Overview

The overview should not be a pile of metrics. It should be a triage board.

Top band:

- Overall server health.
- Active incident count.
- Pending action count.
- Services down/degraded.
- Last successful full check.

Primary body:

- Live service map or dependency strip.
- Active incidents.
- Pending approvals.
- AI recommendation.
- Recent audit/deploy activity.

The strongest object on the page should be the current operational state, not a welcome message.

### Services

The services page should support scanning and comparison.

Use:

- Dense table/list hybrid.
- Status, URL, container, image, last check, response time, restart count, risk.
- Quick filters for down, degraded, unknown, high risk.
- Right panel for selected service.

Service cards can exist on Overview, but the full Services page should not be only cards.

### Service Detail

This page should feel like opening the hood.

Sections:

- Health summary.
- HTTP checks.
- Docker status.
- Resource usage.
- Logs.
- Dependencies.
- Incidents.
- Deployments.
- Runbooks.
- Memory.

Put the most actionable controls near the top:

- Diagnose.
- Fetch logs.
- Request restart.
- Open incident.

### Incidents

Incidents should feel like an operational command center.

Use:

- Severity filters.
- Status filters.
- Timeline previews.
- Owner/assignee.
- Related pending action.
- Resolution state.

Incident detail should be a clean timeline with evidence and decisions. Avoid a giant AI answer blob.

### Approvals

Approvals are where trust is won or lost.

Default sort:

1. Expiring soon.
2. Highest risk.
3. Newest.

Each approval should show:

- Action ID.
- Service.
- Command.
- Risk.
- Reason.
- Expiry.
- Related incident.

Approval controls should never be visually ambiguous.

### AI Memory

Memory is not a notes app. It is operational knowledge with provenance.

Show:

- Type.
- Service.
- Confidence.
- Verified/unverified.
- Source.
- Last used.
- Related incident.

Make verification feel like curation. The operator is teaching AutOps, not dumping notes.

## Copy Voice

AutOps should sound calm, specific, and technically literate.

Good:

- `Website is down. HTTP check returned 502. Container is running.`
- `Restart requires approval because it modifies container state.`
- `No pending action exists for ACT-1001.`
- `Verification passed. Public URL returned 200 after restart.`

Bad:

- `Oops, something went wrong!`
- `Harness the power of AI-driven DevOps.`
- `Click here to unlock powerful automation.`
- `Your infrastructure journey starts now.`

Use short sentences. Name the object. Name the evidence. Name the safe next step.

## Empty, Loading, and Error States

Empty states should be useful, not cute.

Examples:

- No active incidents: `No active incidents. Last full check passed 2m ago.`
- No pending approvals: `No pending approvals. Modifying actions will appear here before execution.`
- No memory: `No verified memory for this service yet. Resolved incidents can create reviewable memory.`

Loading states should map to actual work:

- `Checking HTTP`
- `Inspecting container`
- `Fetching logs`
- `Loading memory`
- `Waiting for verification`

Errors should say what failed and what remains safe.

## Implementation Notes

Recommended stack direction:

- Next.js app shell.
- Tailwind CSS or equivalent utility styling.
- shadcn-style primitives where useful.
- Framer Motion for contained transitions.
- Lucide icons.
- Tables built with a serious table model when data grows.
- Mock data first, but shape it to the real API contract.

Use modern component inspiration, but avoid importing random visual gimmicks. Every component should survive the question: would this help at 2 AM during an incident?

## Prototype Honesty

The current backend does not yet support the full dashboard. The prototype can show the full product vision with realistic mock data, but documentation and internal implementation notes must stay honest:

- Built: verified in current workflow or implementation.
- Partial: some support exists, but the capability is incomplete.
- Aspirational: roadmap only.

The UI can feel futuristic. The claims must stay grounded.

