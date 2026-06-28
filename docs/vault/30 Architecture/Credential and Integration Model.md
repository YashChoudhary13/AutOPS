---
Status: Active
Source Docs:
  - docs/11-credential-and-integration-model.md
  - docs/04-data-and-api-contract.md
Last Updated: 2026-06-28
---

# Credential and Integration Model

AutOps should support BYOK: bring your own keys.

Each workspace or project can connect its own:

```text
AI provider
Notification channel
Infrastructure access
Knowledge store
Workflow connector
```

## Integration Classes

```text
AI provider: OpenRouter, OpenAI-compatible provider, Anthropic, local model
Notification: Discord, Telegram, later Slack or email
Infrastructure: SSH server, router SSH, later cloud or registry tokens
Knowledge: Pinecone, HuggingFace embeddings, later Qdrant/Weaviate/Postgres vector
Workflow: n8n webhook URL and shared secret
```

## Storage Rule

The dashboard may collect and test credentials, but full secret values must never be returned to the browser.

MVP:

```text
n8n owns runtime credentials
dashboard stores connector metadata and setup status
```

Later:

```text
app stores encrypted secrets or references to a secret manager
workflow execution receives only scoped secret references or server-side injected credentials
```

## Required vs Optional

Mock/demo dashboard:

```text
No external credentials required
```

Live diagnosis:

```text
AI provider key
optional notification integration
optional knowledge store
```

Live operations:

```text
AI provider key
notification integration
SSH credential
service/container allowlist
command policy
approval roles
```

RAG-backed diagnosis:

```text
AI provider key
embedding provider key
vector store key/index
optional ingestion source credentials
```

## Dashboard UX

Settings should expose:

```text
AI Providers
Notifications
Infrastructure
Knowledge and Memory
Workflow Connection
```

Each integration should show connected/missing/error status, capabilities unlocked, last tested time, and safe test actions.

## Source Notes

Canonical formal doc: `docs/11-credential-and-integration-model.md`.
