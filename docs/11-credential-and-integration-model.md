# Credential and Integration Model

This document defines how AutOps should support users who bring their own AI provider keys, Discord or Telegram credentials, SSH credentials, and optional knowledge-store credentials.

## Core Decision

AutOps should be BYOK-capable: bring your own keys.

Each workspace or project should have its own integration profile:

```text
Workspace
  -> Integration connections
  -> Secret references
  -> Workflow connector profile
  -> n8n credentials / external secret store
```

The dashboard can collect and manage integration setup, but raw secrets must never be exposed to the browser after submission.

## Credential Classes

### App Credentials

Used by the dashboard/backend itself:

```text
Session secret
Dashboard API key
Database URL
Encryption key / KMS key
Workflow webhook URL
Workflow webhook secret
```

These are platform-level deployment secrets.

### AI Provider Credentials

Used by diagnosis, summarization, and agent reasoning:

```text
OpenRouter API key
OpenAI-compatible provider key
Anthropic API key
Local model endpoint token
```

For MVP, use one selected provider per workspace. Later, support fallback models and per-task routing.

### Notification Credentials

Used for quick-response surfaces:

```text
Discord bot token
Discord application/client credentials, if needed
Telegram bot token
Slack bot token, later
Email/SMTP credentials, later
```

Discord and Telegram should be modeled as notification integrations, not hardcoded assumptions.

### Infrastructure Credentials

Used to inspect or modify user infrastructure:

```text
SSH private key or SSH password
SSH host/user/port
Router SSH credential
Cloud provider token, later
Docker registry token, later
Git provider token, later
```

These are high-risk credentials. They should be scoped to the minimum host, user, and command surface possible.

### Knowledge Credentials

Used for retrieval and memory:

```text
Pinecone API key
Pinecone index name
HuggingFace API key for embeddings
Qdrant/Weaviate/Postgres vector settings, later
Google Drive OAuth, if ingestion is enabled
Notion/GitHub/docs connector credentials, later
```

Pinecone is optional if the workspace uses another vector store or starts without RAG.

## Storage Options

### MVP: n8n-Owned Credentials

In the first implementation, n8n can own most runtime credentials:

```text
OpenRouter
Discord / Telegram
SSH
Pinecone
HuggingFace
Google Drive
```

The dashboard stores only connector metadata and tells the operator which n8n credentials are missing or connected.

This is simpler and safer for a self-hosted setup.

### Later: App-Owned Encrypted Secrets

For a multi-user SaaS-style version, the app should store secrets encrypted at rest and inject them into workflow execution through a controlled backend path.

Requirements:

- Encrypt secrets before storage.
- Use per-workspace scoping.
- Store secret references in ordinary tables, not raw values.
- Mask secrets in logs and UI.
- Rotate and revoke credentials.
- Track who added, edited, tested, or deleted a credential.
- Never send raw secrets to the frontend after initial submission.

## Integration Connection Shape

The dashboard can show this kind of record:

```json
{
  "id": "int_discord_primary",
  "workspaceId": "ws_123",
  "type": "notification",
  "provider": "discord",
  "label": "Primary Discord Server",
  "status": "connected",
  "secretRef": "sec_discord_bot_token",
  "config": {
    "defaultChannelId": "1234567890",
    "enabledEvents": ["incident_detected", "action_approved", "action_failed"]
  },
  "createdBy": "user_123",
  "createdAt": "2026-06-28T00:00:00.000Z",
  "updatedAt": "2026-06-28T00:00:00.000Z"
}
```

The `secretRef` points to a secret store entry. It is not the secret value.

## Secret Reference Shape

```json
{
  "id": "sec_openrouter_primary",
  "workspaceId": "ws_123",
  "provider": "openrouter",
  "purpose": "ai_provider",
  "status": "active",
  "maskedDisplay": "sk-or-...abcd",
  "storage": "n8n-credential",
  "externalCredentialName": "Workspace ws_123 OpenRouter",
  "createdBy": "user_123",
  "rotatedAt": "2026-06-28T00:00:00.000Z"
}
```

## Required vs Optional Setup

Minimum for a dashboard-only mock/demo workspace:

```text
No external credentials required
```

Minimum for live diagnosis without SSH remediation:

```text
AI provider key
Notification key, if alerts are desired
Optional knowledge store
```

Minimum for live server operations:

```text
AI provider key
Notification integration
SSH credential
Service/container allowlist
Command policy
Approval roles
```

Minimum for RAG-backed diagnosis:

```text
AI provider key
Embedding provider key
Vector store key/index
Ingestion source credentials, if syncing external docs
```

## Dashboard UX Implication

Settings should have an Integrations area:

```text
AI Providers
Notifications
Infrastructure
Knowledge and Memory
Workflow Connection
```

Each integration card should show:

- Connected / missing / error status.
- Provider name.
- Last tested time.
- Capabilities unlocked.
- Safe test action.
- Rotate or disconnect action.

The UI should never display full secret values.

## n8n Workflow Implication

Workflows should not hardcode provider-specific assumptions where avoidable.

Instead, the workflow should receive:

```json
{
  "workspace_id": "ws_123",
  "integration_profile_id": "default",
  "source": "dashboard",
  "user_id": "user_123",
  "user_role": "admin",
  "chatInput": "!diagnose website"
}
```

The workflow or API gateway can resolve which credentials and channels belong to that workspace.

For MVP, resolution may be manual in n8n credentials. For production, resolution should be data-driven.

## Safety Rules

- Do not let users paste arbitrary SSH commands into a dashboard path that bypasses policy.
- Do not store SSH keys, API keys, or bot tokens in docs, vault notes, code, screenshots, or logs.
- Do not expose n8n credential IDs or workflow secrets to the browser.
- Require explicit approval roles before modifying actions.
- Treat missing credentials as disabled capabilities, not fatal app failure.
- Keep read-only checks and modifying actions separated.

## Practical Build Order

1. Add integration profile schema and settings screen with mock statuses.
2. Add workflow connector profile for n8n.
3. Add server-side environment variables for the first workspace.
4. Add n8n credential checklist per integration type.
5. Add safe "test connection" actions.
6. Add encrypted app-owned credential storage only after the first self-hosted flow works.
