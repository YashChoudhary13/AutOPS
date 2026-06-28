# AutOps Docs

This directory is the project handoff package. It is designed for an engineer or AI agent who has no prior chat context.

## Reading Path

1. [Project Brief](00-project-brief.md)
2. [Current Workflow Audit](01-current-workflow-audit.md)
3. [Target Architecture](02-target-architecture.md)
4. [Frontend Design and Motion](03-frontend-design-and-motion.md)
5. [Data and API Contract](04-data-and-api-contract.md)
6. [Engineering Roadmap](05-engineering-roadmap.md)
7. [Progress Status](06-progress-status.md)
8. [GPT-5.5 Orchestration Prompt](07-gpt55-orchestration-prompt.md)
9. [Agent Handoff Guide](08-agent-handoff-guide.md)
10. [Obsidian Vault Structure](09-obsidian-vault-structure.md)

## Living Project Brain

Open this `docs/` folder in Obsidian. The top-level files are polished handoff docs, and `vault/` is the living project brain for decisions, agent sessions, Graphify/code graph notes, n8n workflow notes, and Git/project history.

Start in Obsidian with [[vault/00 Home/Home]], [[vault/00 Home/Project Map]], or [[vault/00 Home/Formal Docs Map]].

## Reference Files

The `reference` directory contains the original files supplied to create these docs. Use them for auditability, but remember the source hierarchy:

```text
n8n JSON ground truth
  -> current workflow audit
  -> workflow implementation spec
  -> dashboard feature spec
  -> original frontend prompt
  -> interrupted chat context
```
