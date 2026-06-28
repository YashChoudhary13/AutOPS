---
type: n8n
status: partial
tags:
  - autops
  - command-router
---

# Command Router

## Current Commands

```text
!approve <container>
!deny <container>
!logs <container>
```

## Target Commands

```text
!status
!diagnose <service>
!logs <service> [lines]
!approve <action_id>
!deny <action_id>
!incident <incident_id>
!incidents
!deploy <service> <branch>
!rollback <service>
!backup <service>
!assign-url <service> <url>
!memory add <service> <text>
!memory search <query>
!runbook <service>
!network status
!router status
```

## Core Change

Move approvals from container-name matching to stable action IDs.

