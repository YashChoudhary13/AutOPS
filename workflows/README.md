# Workflows

This folder contains derived workflow artifacts.

## Files

- `autops-main.action-id-draft.json` - generated draft of the current n8n workflow with action-ID approval parsing, deterministic command policy validation, and Data Table updates for approved/denied/executed/failed states.
- `autops-health-check.action-id-draft.json` - generated draft of the health-check workflow that creates action-ID pending actions and Discord approval instructions.
- `n8n-code/` - source snippets used by the generator.
- `n8n-import-checklist.md` - inactive import checklist and required `pending_actions` columns.
- `n8n-fresh-instance-setup.md` - credential, Data Table, workflow-reference, and Discord bridge checklist for a new n8n instance.
- `source/teammate/` - source workflow exports copied from the teammate repo clone.

## Generate

```text
npm run build:n8n-draft
```

## Preflight

```text
npm run check:n8n-import
npm run check:n8n-scope
npm run prepare:n8n-import
```

The preflight validates required nodes, inactive status, action-ID graph routing, generated `pending_actions` columns, and whether the generated drafts changed only the expected parts of the teammate workflows. The package command writes import-ready review files and a manifest under `artifacts/n8n-import/`.

## Important

The generator prefers the teammate workflow clone when present:

```text
Old code/AutOps/n8n Workflows/AutOps Main (1).json
Old code/AutOps/n8n Workflows/AutOps Health Check (1).json
```

If the clone is absent, it falls back to the preserved reference export:

```text
workflows/source/teammate/
docs/reference/autops-main.n8n.json
```

Both source exports are kept unchanged. The draft workflows are inactive by default and should be reviewed before import. The main draft writes approval lifecycle state back to `pending_actions`; the live n8n table must have matching columns before import.
