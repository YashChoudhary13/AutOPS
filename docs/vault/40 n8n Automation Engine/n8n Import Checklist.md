---
Status: Active
Source Docs:
  - workflows/n8n-import-checklist.md
  - workflows/autops-main.action-id-draft.json
  - workflows/autops-health-check.action-id-draft.json
Last Updated: 2026-06-27
---

# n8n Import Checklist

Canonical checklist:

```text
workflows/n8n-import-checklist.md
```

For a brand-new n8n instance, read [[Fresh n8n Setup]] first. A fresh instance needs supporting workflows, credentials, a new `pending_actions` Data Table, and a Discord-to-n8n bridge before activation.

## Preflight Commands

```text
npm run build:n8n-draft
npm run check:n8n-import
npm run check:n8n-scope
npm run prepare:n8n-import
npm test
```

Expected:

- Both generated workflow JSON files are valid.
- `n8n import readiness: PASS`.
- `n8n migration scope: PASS`.
- Import package exists under `artifacts/n8n-import/`.
- All tests pass.

## Import Package

Import from:

```text
artifacts/n8n-import/
```

Files:

```text
AutOps Health Check - Action ID Draft.json
AutOps Main - Action ID Draft.json
manifest.json
```

The manifest records checksums, source workflow paths, required table columns, and preflight commands.

## Required Pending Action Columns

The generated drafts expect `pending_actions` to include:

```text
id
action_id
service_id
container
command
reason
risk_level
status
created_at
detected_at
expires_at
approved_at
approved_by
denied_at
denied_by
executed_at
failed_at
result
audit_event_type
audit_actor
audit_source
audit_command
audit_result
last_audit_event
last_reply
updated_at
```

## Activation Rule

Import the generated workflows as inactive drafts first. Do not activate until a test Discord channel confirms:

- The Discord bridge provides `content`, `channel_id`, `user_id`, `user_role`, and `source`.
- `!approve ACT-*` works.
- `!deny ACT-*` persists denial.
- `!approve <container>` no longer works.
- Blocked commands cannot reach SSH.
- Approved actions move through approved -> executed or failed.

## Scope Guard

The scope guard compares the generated drafts against the teammate workflow source. Import should stop if it reports unexpected node changes, removed source nodes, or unexpected connection changes.

## Related Notes

- [[Existing Workflow Repo]]
- [[Workflow Backlog]]
- [[Approval Rules]]
- [[Current Focus]]
