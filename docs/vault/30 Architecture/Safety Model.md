---
type: architecture
status: active
tags:
  - autops
  - safety
---

# Safety Model

AutOps should treat the AI as advisory. Deterministic workflow code decides whether commands can execute.

## Risk Classes

- Read-only: can execute after target allowlist validation.
- Medium-risk: create pending action and require approval.
- High-risk: require owner-level approval and stronger confirmation.
- Blocked: never execute from AutOps.

## Near-Term Safety Work

- Replace container-name approvals with action IDs.
- Add policy validator before SSH execution.
- Add command allowlist.
- Add service/container allowlist.
- Persist approve/deny state.
- Add audit events.

## Related

- [[vault/80 Operations/Approvals]]
- [[vault/80 Operations/Audit Trail]]
- [[vault/40 n8n Automation Engine/Command Router]]

