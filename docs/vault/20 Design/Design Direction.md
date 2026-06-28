---
Status: Active
Source Docs:
  - docs/03-frontend-design-and-motion.md
  - docs/08-agent-handoff-guide.md
Last Updated: 2026-06-27
---

# Design Direction

## Visual Direction

AutOps should feel like a futuristic operations cockpit for real on-call pressure: calm until something is wrong, fast when the operator has intent, and serious when an action can change infrastructure.

The product should feel:

- Mission control, not spaceship wallpaper.
- Premium developer tool, not crypto terminal.
- Dense and legible, not cluttered.
- Animated through state, not decoration.
- Futuristic, but believable enough to run production from.

## Design Principles

- Build the dashboard experience first, not a landing page.
- Use real infrastructure nouns: container, action ID, incident, runbook, verification, audit, health check, route, volume.
- Show exact commands before approval.
- Show timestamps and elapsed durations.
- Show confidence only when it affects trust.
- Prefer one strong live system object over five generic stat cards.
- Distinguish live-backed, mock, and roadmap-only surfaces.

## Layout System

- Persistent left rail for navigation.
- Compact top bar for environment, health, refresh time, command palette, approvals, and user/session controls.
- Main workspace with two modes:
  - More visual for overview and incident triage.
  - Denser and table-friendly for logs, audit, services, and approvals.
- Right context panel for service quick view, incident summary, AI diagnosis, approval review, logs, or runbook detail.

## Tone and Feel

AutOps should sound calm, specific, and technically literate.

Good copy:

- `Website is down. HTTP check returned 502. Container is running.`
- `Restart requires approval because it modifies container state.`
- `Verification passed. Public URL returned 200 after restart.`

Avoid:

- Generic SaaS marketing.
- Cute incident copy.
- Vague AI claims.
- "Oops" style errors.

## UI Personality

The UI should be precise and composed. Critical states should be unmistakable but not theatrical. Approval surfaces should feel serious and checklist-like.

## Accessibility Considerations

- Do not rely on color alone for status.
- Keep contrast high for important text.
- Use readable monospace for logs and commands.
- Avoid constant pulsing or excessive motion.
- Respect reduced-motion preferences.
- Keep buttons and approval actions visually unambiguous.

## Source Notes

This note distills `03-frontend-design-and-motion.md` into reusable design principles.

