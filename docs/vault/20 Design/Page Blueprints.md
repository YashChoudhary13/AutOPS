---
type: design
status: draft
tags:
  - autops
  - pages
---

# Page Blueprints

## Overview

Purpose: triage board.

Must show:

- Overall server health.
- Active incidents.
- Pending approvals.
- Service map/dependency strip.
- AI recommendation.
- Recent audit/deploy activity.

## Services

Purpose: scan and compare services.

Use a dense table/list hybrid with a right context panel.

## Approvals

Purpose: decision surface for modifying infrastructure.

Must show exact command, risk, expiry, pre-checks, expected post-check, and related incident.

## Incidents

Purpose: operational command center.

Use filters, timelines, evidence, decisions, and related actions.

