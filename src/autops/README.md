# AutOps Safety Core

This folder contains small zero-dependency JavaScript primitives for the Phase 1 safety foundation:

- command parsing and routing
- action-ID approval validation
- pending action state transitions
- deterministic shell command policy checks
- audit-event shaping for approve/deny decisions

The code is intentionally framework-free so it can be used by a future API gateway, tested locally, or adapted into n8n Code nodes.

## Entry Point

```js
const {
  routeCommand,
  classifyShellCommand,
  createPendingAction,
  approvePendingAction,
  denyPendingAction
} = require("./src/autops");
```

## Safety Rules

- `!approve` and `!deny` require action IDs such as `ACT-1001`.
- Read-only commands do not create pending actions.
- Modifying commands require pending actions and approval.
- Commands are checked against deterministic policy before approval.
- Shell control operators and unknown commands are blocked by default.
- Secrets, credentials, raw webhook URLs, and sensitive server values do not belong in this code or docs.

