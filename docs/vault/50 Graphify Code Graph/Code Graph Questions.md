---
Status: Active
Source Docs:
  - docs/02-target-architecture.md
  - docs/04-data-and-api-contract.md
  - docs/05-engineering-roadmap.md
  - docs/06-progress-status.md
Last Updated: 2026-06-27
---

# Code Graph Questions

## Architecture Questions

- Which UI pages depend on which API routes?
- Which API routes can trigger n8n?
- Which n8n paths can execute SSH?
- Which tables feed which dashboard surfaces?
- Which workflow nodes can create pending actions?
- Which workflow nodes send Discord messages?

## Command Router Questions

- What services call the command router?
- Which files define supported commands?
- Which code handles approval decisions?
- Which command paths require action IDs?
- Which route handles unsupported commands?
- Where are command validation failures logged?

## Safety Questions

- Where can modifying commands enter the system?
- Where are commands validated?
- Where are roles checked?
- Where are approvals persisted?
- Where are audit events written?
- Which code blocks direct arbitrary SSH?

## Dashboard Questions

- Which UI components display live data?
- Which pages are still mock-only?
- Which components can create pending actions?
- Which components render exact commands before approval?

## n8n Questions

- Which workflow nodes can trigger deployments?
- Which workflow nodes can call router tools?
- Which paths return structured JSON?
- Which paths only return Discord messages?

## Documentation Questions

- Which roadmap items are not implemented?
- Which docs still describe Aspirational behavior as if built?
- Which source docs populate each vault note?

## Source Notes

These questions are extracted from architecture, API, roadmap, and status gaps.

