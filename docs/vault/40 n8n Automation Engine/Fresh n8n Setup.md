# Fresh n8n Setup

Use this note when AutOps is installed into a new n8n instance instead of imported into the teammate's existing deployment.

## LLM Key

`freellmapi` can be used if it is an OpenRouter API key. The current draft uses the n8n `OpenRouter Chat Model` node with:

```text
nvidia/nemotron-3-nano-30b-a3b:free
```

If the key belongs to another OpenAI-compatible provider, switch the workflow node to the matching OpenAI-compatible chat model setup instead of using the OpenRouter credential.

## Required Credentials

| Purpose | Credential | Required |
| --- | --- | --- |
| LLM chat | OpenRouter API | Yes |
| Discord replies and alerts | HTTP Header Auth with `Authorization: Bot <token>` | Yes |
| Docker server execution | SSH credential for `SSH_n8n_Server` | Yes |
| Pinecone retrieval | Pinecone API | If RAG remains enabled |
| HuggingFace embeddings | HuggingFace API | If RAG remains enabled |
| Router execution | SSH credential for `SSH_MikroTik_Router` | Optional |
| Drive ingestion | Google Drive OAuth2 | Optional |

Do not store credential values in the vault.

## Required Fresh-Instance Work

1. Create the `pending_actions` Data Table with the generated columns from [[n8n Import Checklist]].
2. Import supporting workflows from `workflows/source/teammate/`.
3. Import generated inactive drafts from `artifacts/n8n-import/`.
4. Re-select the new `pending_actions` table in every Data Table node.
5. Re-select local workflow references for `Website Checker`, `SSH_n8n_Server`, and `SSH_MikroTik_Router`.
6. Reconnect OpenRouter, Discord, SSH, Pinecone, and HuggingFace credentials.
7. Test with a non-production Discord channel before activation.

## Discord Bridge Contract

The main n8n workflow expects a Discord bridge to POST to:

```text
POST /webhook/autops-discord
```

Payload shape:

```json
{
  "content": "!approve ACT-WEBSITE-START",
  "channel_id": "DISCORD_CHANNEL_ID",
  "user_id": "DISCORD_USER_ID",
  "user_role": "admin",
  "source": "discord"
}
```

`user_role` is required for approvals. Current accepted roles:

```text
admin
owner
```

The old clone references a `discord-bot` service, but the bot source folder is not present in this repo snapshot. A fresh n8n setup therefore needs the missing teammate bot code or a replacement Discord bridge.

## Source

Detailed operator checklist: `workflows/n8n-fresh-instance-setup.md`.
