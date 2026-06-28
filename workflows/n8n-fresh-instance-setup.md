# Fresh n8n Instance Setup

Use this when AutOps is being installed into a new n8n instance instead of migrated inside the teammate's existing n8n.

## Can `freellmapi` Be Used?

Yes, if `freellmapi` is an OpenRouter API key, use it in an n8n credential of type `OpenRouter API`.

The generated main workflow currently uses:

```text
Node: OpenRouter Chat Model
Credential type: OpenRouter API
Model: nvidia/nemotron-3-nano-30b-a3b:free
```

If `freellmapi` is not an OpenRouter key but is OpenAI-compatible through another provider, do not put it into the OpenRouter credential. In that case, either switch the node to an OpenAI-compatible chat model node with the provider's base URL, or keep OpenRouter and create a real OpenRouter key.

Free model keys are acceptable for initial testing, but production AutOps should eventually use a stable paid or reserved model because health checks and approvals should not depend on best-effort free-model availability.

## Credentials To Create

Create these credentials in the new n8n instance before final activation:

| Purpose | n8n credential type | Used by | Required now |
| --- | --- | --- | --- |
| LLM chat | `OpenRouter API` | `OpenRouter Chat Model` | Yes |
| Discord replies | `HTTP Header Auth` | `Route 0 (ai)`, `Route 1 (approve)`, `Route 2 (logs)`, `Route 3 (reply)`, `Send Discord Alert` | Yes |
| Docker server SSH | `SSH Password` or equivalent SSH credential | `SSH_n8n_Server` | Yes |
| Pinecone retrieval | `Pinecone API` | `Pinecone Vector Store` | Required if AI RAG is enabled |
| HuggingFace embeddings | `HuggingFace API` | `Embeddings HuggingFace Inference` | Required if AI RAG is enabled |
| MikroTik router SSH | SSH credential | `SSH_MikroTik_Router` | Optional; keep inactive unless router access is intended |
| Google Drive ingestion | `Google Drive OAuth2 API` | `Data Ingestion` | Optional; only needed for re-indexing docs from Drive |

For Discord HTTP Header Auth, configure:

```text
Header name: Authorization
Header value: Bot <DISCORD_BOT_TOKEN>
```

The Discord bot must have access to the target channel and permission to send messages.

## Data Table

Create an n8n Data Table named:

```text
pending_actions
```

Required columns are listed in `workflows/n8n-import-checklist.md`.

Because this is a fresh n8n instance, imported workflow JSON will still reference the teammate instance's old Data Table ID. After import, open every Data Table node and re-select the new `pending_actions` table:

```text
AutOps Health Check - Action ID Draft:
- Upsert row(s)

AutOps Main - Action ID Draft:
- Get Pending Action
- Update Pending Approved
- Update Pending Execution Result
- Update Pending Denied
```

## Workflow Import Order

Import supporting workflows first:

```text
workflows/source/teammate/Website Checker.json
workflows/source/teammate/SSH_n8n_Server.json
workflows/source/teammate/SSH_MikroTik_Router.json
```

Then import the generated inactive drafts:

```text
artifacts/n8n-import/AutOps Health Check - Action ID Draft.json
artifacts/n8n-import/AutOps Main - Action ID Draft.json
```

Optional later import:

```text
workflows/source/teammate/Data Ingestion.json
```

After import, workflow IDs will be different from the teammate instance. Re-select these workflow references in the main and health-check drafts:

```text
Website Checker
SSH_n8n_Server
SSH_MikroTik_Router
```

## Discord Input Bridge

The n8n main workflow exposes:

```text
POST /webhook/autops-discord
```

The old repo references a `discord-bot` service, but the cloned snapshot does not include that bot source folder. For a fresh n8n instance, provide a Discord bridge that listens to Discord messages and POSTs this shape into n8n:

```json
{
  "content": "!approve ACT-WEBSITE-START",
  "channel_id": "DISCORD_CHANNEL_ID",
  "user_id": "DISCORD_USER_ID",
  "user_role": "admin",
  "source": "discord"
}
```

Role values expected by the current validator:

```text
admin: can approve medium-risk actions
owner: can approve medium-risk and high-risk actions
```

If `user_role` is missing, approvals intentionally fail with `USER_ROLE_REQUIRED`.

## Activation Sequence

1. Run local preflight:

   ```text
   npm run build:n8n-draft
   npm run check:n8n-import
   npm run check:n8n-scope
   npm run prepare:n8n-import
   npm test
   ```

2. Import workflows in the order above.
3. Reconnect credentials, Data Table references, and workflow references.
4. Keep both generated drafts inactive.
5. Use n8n's test webhook first, then a non-production Discord channel.
6. Verify `!deny ACT-*`, `!approve ACT-*`, `!approve website`, and a blocked command.
7. Activate only after the manual checklist passes.
