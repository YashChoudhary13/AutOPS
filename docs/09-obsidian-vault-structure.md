# Obsidian Vault Structure

The Obsidian vault root is `docs/`.

Top-level files in `docs/` are polished handoff docs. The living project brain lives in `docs/vault/`.

## Tool Model

```text
Obsidian = project brain
Graphify = AI/code graph layer
Git = version history
Claude/Codex = execution agents
n8n = automation engine
```

## Folder Structure

```text
docs/
  00-project-brief.md
  01-current-workflow-audit.md
  ...
  reference/
  vault/
    00 Home/
    10 Product Brain/
    20 Design/
    30 Architecture/
    40 n8n Automation Engine/
    50 Graphify Code Graph/
    60 Execution Agents/
    70 Git Version History/
    80 Operations/
    90 Knowledge Base/
    Templates/
    Archive/
```

## Folder Responsibilities

| Folder | Purpose |
| --- | --- |
| `00 Home` | Command center, project map, open questions. |
| `10 Product Brain` | Vision, roadmap, decisions. |
| `20 Design` | Taste guide, motion system, page blueprints. |
| `30 Architecture` | System architecture, API/data contracts, safety model. |
| `40 n8n Automation Engine` | Current workflow, workflow backlog, command router notes. |
| `50 Graphify Code Graph` | Code graph questions, dependency maps, graph index. |
| `60 Execution Agents` | Codex/Claude operating manual, prompts, session logs. |
| `70 Git Version History` | Git strategy, release log, change journal. |
| `80 Operations` | Runbooks, incidents, approvals, audit trail. |
| `90 Knowledge Base` | Glossary, service registry, source material index. |
| `Templates` | Reusable note templates. |
| `Archive` | Superseded or stale notes. |

## Usage Flow

1. Open `docs/` in Obsidian.
2. Turn durable decisions into `Decision Log` entries.
3. Track agent sessions in `Codex Session Log` or prompt notes.
4. Keep implementation history in Git and summarize important changes in `Change Journal`.
5. Keep rough thinking in `docs/vault/`.
6. Promote stable knowledge into top-level `docs/*.md` when another agent or engineer should rely on it.

## Integration Rule

The same information can exist in two forms:

- Living form: connected Obsidian notes under `docs/vault/`.
- Handoff form: polished documents at the top level of `docs/`.

When the project changes materially, update both the relevant living note and the relevant formal doc.
