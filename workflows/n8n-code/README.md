# n8n Code Node Snippets

These snippets are n8n-ready versions of the Phase 1 safety work.

They are generated into a draft workflow by:

```text
npm run build:n8n-draft
```

The original workflow exports are kept untouched. The generator prefers the ignored teammate clone in `Old code/AutOps/n8n Workflows`, then falls back to tracked source snapshots in `workflows/source/teammate`, then to `docs/reference/autops-main.n8n.json` for the main workflow.

Draft outputs are written to:

```text
workflows/autops-main.action-id-draft.json
workflows/autops-health-check.action-id-draft.json
```

## Snippets

- `command-router.js` - parses `!approve ACT-*`, `!deny ACT-*`, and `!logs <container> [lines]`.
- `validate-pending-action.js` - looks up pending actions by action ID, validates command policy before SSH, routes valid denies through persistence, and rejects missing role/expired/unsupported actions.
- `build-approve-reply.js` - builds action-ID aware approval replies.
- `build-logs-reply.js` - builds logs replies from the validated route.
- `health-parse-container-status.js` - creates action-ID pending action records for failed containers.
- `health-build-discord-embed.js` - sends action-ID approval instructions in Discord alerts.

## Important

The generated main draft also inserts Data Table update nodes for approved, denied, executed, and failed states. Those nodes write audit-shaped fields into `pending_actions`; a separate `audit_events` table is still a future hardening step.
