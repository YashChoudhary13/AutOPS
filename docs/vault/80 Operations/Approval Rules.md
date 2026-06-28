---
Status: Active
Source Docs:
  - docs/01-current-workflow-audit.md
  - docs/02-target-architecture.md
  - docs/04-data-and-api-contract.md
  - docs/05-engineering-roadmap.md
Last Updated: 2026-06-27
---

# Approval Rules

## Current Reality

The current workflow approves by container name. This is ambiguous and should be replaced.

## Target Approval Model

Approvals should use action IDs:

```text
!approve ACT-1001
!deny ACT-1001
```

## What Can Run Automatically

Read-only commands after target allowlist validation:

- Check service status.
- Fetch logs.
- Inspect container.
- Check disk.
- Check memory.
- Check uptime.
- Check URL health.

## What Requires Approval

Medium-risk actions:

- Restart container.
- Redeploy service.
- Rollback deployment.
- Clear application cache.
- Renew SSL certificate.
- Recreate reverse proxy route.
- Backup now.

High-risk actions require owner approval:

- Restart database.
- Restore backup.
- Delete container.
- Prune Docker volumes.
- Modify firewall.
- Modify router.
- Change DNS.
- Rotate secrets.
- Delete deployment.

## What Is Forbidden

- Raw arbitrary SSH from frontend.
- AI-direct modifying commands.
- Unknown shell scripts.
- Destructive filesystem commands.
- Commands that pipe remote scripts into shells.
- Secret exposure in logs or notes.

## Production vs Development Differences

Open Question: define environment-specific policies.

Suggested:

- Production requires strict action IDs, approval, expiry, and audit.
- Development may allow more diagnostics but should still block destructive unknown commands.

## Audit Trail Requirements

Every approval flow should log:

- Action ID.
- Actor.
- Role.
- Source.
- Command.
- Risk.
- Approval/denial.
- Execution result.
- Verification result.

## Source Notes

This note consolidates approval rules from workflow audit, architecture, API contract, and roadmap docs.

