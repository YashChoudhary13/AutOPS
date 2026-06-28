---
type: operations
status: active
tags:
  - autops
  - approvals
---

# Approvals

## Current Reality

The workflow approves by container name:

```text
!approve <container>
```

## Target

Approvals should use action IDs:

```text
!approve ACT-1001
```

## Approval Note Requirements

- Action ID.
- Service.
- Container.
- Exact command.
- Risk.
- Reason.
- Created by.
- Approved by.
- Expiry.
- Verification result.

