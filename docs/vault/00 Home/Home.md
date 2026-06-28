---
Status: Active
Source Docs:
  - README.md
  - docs/00-project-brief.md
  - docs/06-progress-status.md
  - docs/08-agent-handoff-guide.md
  - docs/09-obsidian-vault-structure.md
Last Updated: 2026-06-27
---

# Home

AutOps is an AI-assisted DevOps command center for small teams that need production-style operations without a full SRE team.

The project brain lives here in the Obsidian vault. The formal source docs remain at the top level of `docs/`; these vault notes reorganize that knowledge into connected, working project memory.

## Mission

AutOps should help an operator quickly answer:

```text
What is broken? Why? What can I safely do next?
```

## Current Focus

Read [[Current Focus]] first. The current safest implementation direction is the backend safety foundation:

- Move approvals from container names to stable action IDs.
- Upgrade `pending_actions`.
- Add deterministic command validation before SSH execution.
- Persist approve/deny state.
- Add minimal audit events.

## Important Notes

- [[Current Focus]]
- [[Project Map]]
- [[Product Vision]]
- [[System Architecture]]
- [[API Contracts]]
- [[Command Router Spec]]
- [[Existing Workflow Repo]]
- [[n8n Import Checklist]]
- [[Dashboard UX Blueprint]]
- [[Agent Operating Manual]]
- [[DevOps Runbook]]
- [[Decision Log]]

## AI-Agent Reading Order

1. [[Home]]
2. [[Current Focus]]
3. [[Project Map]]
4. [[Current Workflow Summary]]
5. [[Progress Status]]
6. [[System Architecture]]
7. [[Safety and Permissions Model]]
8. [[Agent Operating Manual]]
9. Relevant source docs from [[Source Material Index]]

## How To Use This Vault

- Use `docs/*.md` for polished handoff docs.
- Use `docs/vault/` for working memory, decisions, implementation context, and agent session notes.
- Add new durable decisions to [[Decision Log]].
- Add implementation summaries to [[Change Journal]].
- Add agent work logs to [[Agent Session Log]].
- Add operational lessons to [[DevOps Runbook]], [[Incident Log]], or [[Service Registry]].

## No Secrets Rule

Do not store secrets, tokens, credentials, private keys, raw webhook URLs, sensitive server values, or private operational credentials in this vault. Reference the existence of integrations, but keep secrets in the proper secret manager or runtime environment.

## Source Notes

This note consolidates the product mission from `00-project-brief.md`, the active priorities from `06-progress-status.md`, and the vault usage model from `09-obsidian-vault-structure.md`.
