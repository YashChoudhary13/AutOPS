# n8n Import Checklist

Use this checklist before importing the generated action-ID drafts into n8n.

For a brand-new n8n instance, read `workflows/n8n-fresh-instance-setup.md` first. Fresh instances also need supporting workflows, credentials, a new `pending_actions` Data Table, and a Discord-to-n8n bridge.

## Generated Drafts

```text
workflows/autops-main.action-id-draft.json
workflows/autops-health-check.action-id-draft.json
```

Both drafts must remain inactive on import until manual review is complete.

## Preflight

Run:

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

Use:

```text
artifacts/n8n-import/
```

Files:

```text
AutOps Health Check - Action ID Draft.json
AutOps Main - Action ID Draft.json
manifest.json
```

`manifest.json` records the source workflow paths, draft filenames, SHA-256 checksums, required `pending_actions` columns, and preflight commands.

## Required `pending_actions` Columns

The generated drafts expect the existing n8n Data Table named `pending_actions` to have these columns:

```text
action_id
approved_at
approved_by
audit_actor
audit_command
audit_event_type
audit_result
audit_source
command
container
created_at
denied_at
denied_by
detected_at
executed_at
expires_at
failed_at
id
last_audit_event
last_reply
reason
result
risk_level
service_id
status
updated_at
```

Recommended future columns from the broader data contract:

```text
incident_id
requested_by
runbook_id
verification_json
```

## Import Review

1. Import `artifacts/n8n-import/AutOps Health Check - Action ID Draft.json` as inactive.
2. Import `artifacts/n8n-import/AutOps Main - Action ID Draft.json` as inactive.
3. Confirm both drafts point at the real `pending_actions` Data Table.
4. Confirm Discord credential references are correct.
5. Confirm `Edit Fields` normalizes `chatInput`, `channel_id`, `sessionId`, `user_id`, `user_role`, and `source`.
6. Confirm SSH subworkflow references still point to `SSH_n8n_Server`.
7. Confirm router subworkflow references still point to `SSH_MikroTik_Router`.
8. Confirm `Website Checker` workflow reference is still correct.
9. Keep the current live workflows active until the inactive drafts pass manual tests.

## Scope Guard

Run this before every import attempt:

```text
npm run check:n8n-scope
```

This compares the generated drafts against the teammate source workflows. It should only report the expected node and connection changes:

- Main workflow Code node replacements.
- Main workflow approve/deny/logs routing changes.
- Main workflow `pending_actions` status update nodes.
- Health-check parsing, Discord embed, and pending-action upsert changes.

Do not import if the scope checker reports any unexpected changed node, removed source node, or unexpected connection change.

## Manual Tests

Use a non-production Discord channel or test copy first.

1. Run the health-check draft with one intentionally stopped non-critical container.
2. Confirm the Discord alert says `!approve ACT-*`, not `!approve <container>`.
3. Confirm a row is created or updated in `pending_actions` with `id` and `action_id`.
4. Send `!deny ACT-*`.
5. Confirm `status = denied` and `denied_at` is set.
6. Trigger another pending action.
7. Send `!approve ACT-*` as an allowed role.
8. Confirm `status = approved` before SSH runs.
9. Confirm the stored command is the validated command from `pending_actions`.
10. Confirm the final status becomes `executed` or `failed`.

## Do Not Activate If

- The table is missing required columns.
- Any modifying command can reach SSH without `Validate Pending`.
- A container-name approval like `!approve website` still works.
- A blocked command can reach the SSH subworkflow.
- Discord replies leak secrets, raw host details, tokens, or operational credentials.
