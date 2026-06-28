---
Status: Active
Source Docs:
  - docs/03-frontend-design-and-motion.md
Last Updated: 2026-06-27
---

# Motion System

## Motion Principles

Motion should explain state and causality. It should never become the system.

Use motion for:

- Diagnosis progress.
- Service health transitions.
- Incident escalation and resolution.
- Approval execution.
- Verification.
- Logs streaming.
- Dependency graph focus.
- Command palette result transitions.

## Page Transitions

- Drawers and panels: 180-260ms.
- Command palette open: 120-160ms.
- Page-to-panel focus transitions should preserve spatial context.
- Avoid bouncy effects for serious operational actions.

## Status Animations

Service check:

```text
UNKNOWN -> CHECKING -> UP
```

Approval:

```text
PENDING -> APPROVED -> EXECUTING -> VERIFYING -> RESOLVED
```

Incident:

```text
DETECTED -> DIAGNOSED -> ACTION PROPOSED -> APPROVED -> VERIFIED -> RESOLVED
```

## Loading States

Loading text should map to real work:

- `Checking HTTP`
- `Inspecting container`
- `Fetching logs`
- `Loading memory`
- `Waiting for verification`

## Success / Failure States

- Success should show what was verified, not just "done".
- Failure should show what failed and what remains safe.
- Critical states should be clear without becoming unreadable.

## What Motion Should Not Do

- Do not use constant animated backgrounds.
- Do not use floating particles or decorative orbs.
- Do not pulse everything.
- Do not keep shimmer loaders after data is available.
- Do not obscure commands, logs, or approval controls.
- Respect reduced-motion preferences.

## Source Notes

This note extracts motion rules and timing guidance from `03-frontend-design-and-motion.md`.

