---
Status: Active
Source Docs:
  - docs/02-target-architecture.md
  - docs/04-data-and-api-contract.md
  - docs/05-engineering-roadmap.md
Last Updated: 2026-06-27
---

# Data Flow

## User Command Flow

```mermaid
flowchart TD
  User["Operator"] --> Dashboard["Dashboard or Discord"]
  Dashboard --> Gateway["Unified Input Gateway"]
  Gateway --> Router["Command Router"]
  Router --> Policy["Policy Engine"]
  Policy --> AI["AI Diagnosis"]
  Policy --> Tools["Read-only Tools"]
  AI --> Response["Dashboard JSON or Discord Reply"]
```

## Discord Notification Flow

```mermaid
flowchart TD
  Event["Incident / approval / execution event"] --> N8N["n8n"]
  N8N --> Format["Format Discord Message"]
  Format --> Discord["Discord Channel"]
```

Discord should mirror important operational events but not become the only source of truth.

## Approval Flow

```mermaid
flowchart TD
  AI["AI proposes action"] --> Policy["Policy validates"]
  Policy --> Pending["Create pending action"]
  Pending --> Human["Human approves or denies"]
  Human --> Execute["Execute approved runbook"]
  Execute --> Verify["Post-check verification"]
  Verify --> Audit["Audit event"]
  Verify --> Incident["Update incident"]
```

## Deployment Flow

Target flow:

```mermaid
flowchart TD
  Request["Deploy request"] --> Validate["Validate role and target"]
  Validate --> Pending["Pending action if modifying"]
  Pending --> Runbook["Deployment runbook"]
  Runbook --> Verify["Health verification"]
  Verify --> Status["Deployment status"]
  Status --> Audit["Audit event"]
```

Deployment is Aspirational until backend support exists.

## Incident Flow

```text
Detection
  -> Diagnosis
  -> Recommended action
  -> Pending action
  -> Human approval or denial
  -> Runbook execution
  -> Auto-verification
  -> Incident resolution or escalation
  -> Audit event
  -> Optional memory creation
```

## Agent Memory Update Flow

```text
Resolved incident
  -> Memory suggestion
  -> Human review
  -> Verified memory
  -> Optional Pinecone sync
  -> Used in future diagnosis
```

## Source Notes

These flows consolidate the target architecture, API contract, and roadmap.

