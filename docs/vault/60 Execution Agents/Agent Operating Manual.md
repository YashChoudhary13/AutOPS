---
Status: Active
Source Docs:
  - docs/07-gpt55-orchestration-prompt.md
  - docs/08-agent-handoff-guide.md
  - docs/09-obsidian-vault-structure.md
Last Updated: 2026-06-27
---

# Agent Operating Manual

## How Agents Should Read The Vault

Start with:

1. [[Home]]
2. [[Current Focus]]
3. [[Project Map]]
4. [[Current Workflow Summary]]
5. [[System Architecture]]
6. [[Safety and Permissions Model]]
7. [[Command Router Spec]]
8. [[Source Material Index]]

Then read the relevant formal docs for the task.

## What Files To Inspect First

- `docs/00-project-brief.md`
- `docs/01-current-workflow-audit.md`
- `docs/06-progress-status.md`
- `docs/05-engineering-roadmap.md`
- Relevant files under `docs/reference`
- Relevant vault notes under `docs/vault`

## How To Make Changes

- Preserve source docs unless the task explicitly updates them.
- Keep living vault notes and formal docs aligned.
- Prefer narrow, auditable changes.
- Distinguish Built, Partial, and Aspirational status.
- Treat n8n JSON as current implementation ground truth.
- Treat spec docs as roadmap unless verified.

## Ground Truth Guardrails

For n8n workflow migration work:

- Treat `Old code/AutOps/n8n Workflows/*.json` as the teammate source when present.
- Treat `workflows/source/teammate/` as tracked snapshots, not live deployment proof.
- Treat `workflows/*.action-id-draft.json` as generated inactive drafts.
- Do not claim live n8n changed unless an operator imports/activates the draft in n8n.
- Run `npm run check:n8n-import` before saying drafts are import-ready.
- Run `npm run check:n8n-scope` before saying changes stayed within intended workflow scope.
- Stop if a checker reports unexpected nodes, removed source nodes, or unexpected connection changes.

## How To Log Changes

- Update [[Change Journal]] for meaningful documentation or implementation changes.
- Update [[Decision Log]] for durable decisions.
- Update [[Agent Session Log]] for substantial agent sessions.
- Update [[Current Focus]] when priorities change.

## Avoid Overwriting Human Decisions

- Do not replace decisions silently.
- If a decision seems wrong, add a Revisit Later decision or open question.
- If source docs conflict, call out the conflict.
- Never promote aspirational behavior as implemented.

## When To Ask For Human Approval

- Changing product direction.
- Removing roadmap scope.
- Touching secrets or credentials.
- Expanding live infrastructure control.
- Making destructive Git or filesystem changes.
- Turning a mock capability into live modifying behavior.

## No Secrets Rules

- Do not store secrets, tokens, credentials, private keys, raw webhook URLs, or sensitive server values in docs or vault notes.
- Refer to integrations by role, not secret value.
- Keep runtime secrets in environment/secret stores.

## Agent Behavior Principles

- The AI may propose; deterministic code validates.
- Human approval is required for modifying actions.
- Safety foundation comes before dashboard control.
- The frontend should be ambitious but honest.
- Use design docs to avoid generic AI-made UI.

## Source Notes

This note consolidates the GPT-5.5 orchestration prompt and agent handoff guide.
