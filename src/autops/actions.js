"use strict";

const { ok, err } = require("./errors");
const { assertApprovalAllowed, classifyShellCommand } = require("./policy");

const ACTION_ID_PATTERN = /^ACT-[A-Z0-9][A-Z0-9-]*$/;

function normalizeActionId(value) {
  return String(value || "").trim().toUpperCase();
}

function isActionId(value) {
  return ACTION_ID_PATTERN.test(normalizeActionId(value));
}

function createActionId(sequence) {
  if (sequence !== undefined && sequence !== null) {
    const cleanSequence = String(sequence).trim().toUpperCase().replace(/[^A-Z0-9-]/g, "");
    if (!cleanSequence) {
      throw new Error("Action sequence cannot be empty.");
    }
    return `ACT-${cleanSequence}`;
  }

  const stamp = Date.now().toString(36).toUpperCase();
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ACT-${stamp}-${suffix}`;
}

function createPendingAction(input, options = {}) {
  const policy = classifyShellCommand(input.command, options.policy || {});

  if (!policy.ok) {
    return policy;
  }

  if (!policy.requiresApproval) {
    return err("ACTION_NOT_REQUIRED", "Read-only commands should not create pending actions.", {
      command: policy.command
    });
  }

  const now = options.now ? new Date(options.now) : new Date();
  const ttlMs = options.ttlMs || 15 * 60 * 1000;
  const expiresAt = new Date(now.getTime() + ttlMs).toISOString();
  const id = normalizeActionId(input.id || createActionId(input.sequence));

  if (!isActionId(id)) {
    return err("ACTION_ID_INVALID", "Pending action ID must look like ACT-1001.", {
      actionId: id
    });
  }

  return ok({
    action: {
      id,
      incidentId: input.incidentId || null,
      serviceId: input.serviceId || policy.target || null,
      container: input.container || policy.target || null,
      command: policy.command,
      runbookId: input.runbookId || null,
      reason: input.reason || "No reason provided.",
      riskLevel: policy.risk,
      status: "pending",
      createdAt: now.toISOString(),
      expiresAt,
      requestedBy: input.requestedBy || null,
      approvedBy: null,
      executedAt: null,
      result: null,
      verification: null
    }
  });
}

function approvePendingAction(action, actor, options = {}) {
  const now = options.now ? new Date(options.now) : new Date();
  const normalizedAction = { ...action, id: normalizeActionId(action.id) };

  if (!isActionId(normalizedAction.id)) {
    return err("ACTION_ID_INVALID", "Pending action has an invalid action ID.", {
      actionId: normalizedAction.id
    });
  }

  if (normalizedAction.status !== "pending") {
    return err("ACTION_NOT_PENDING", "Only pending actions can be approved.", {
      actionId: normalizedAction.id,
      status: normalizedAction.status
    });
  }

  if (normalizedAction.expiresAt && new Date(normalizedAction.expiresAt).getTime() <= now.getTime()) {
    return err("ACTION_EXPIRED", "Pending action has expired.", {
      actionId: normalizedAction.id
    });
  }

  const roleCheck = assertApprovalAllowed({
    role: actor && actor.role,
    risk: normalizedAction.riskLevel
  });

  if (!roleCheck.ok) {
    return roleCheck;
  }

  const policy = classifyShellCommand(normalizedAction.command, options.policy || {});
  if (!policy.ok) {
    return policy;
  }

  return ok({
    action: {
      ...normalizedAction,
      status: "approved",
      approvedBy: actor && actor.id ? actor.id : "unknown",
      approvedAt: now.toISOString()
    },
    auditEvent: {
      time: now.toISOString(),
      actor: actor && actor.id ? actor.id : "unknown",
      source: actor && actor.source ? actor.source : "unknown",
      eventType: "action_approved",
      actionId: normalizedAction.id,
      command: normalizedAction.command,
      result: "approved"
    }
  });
}

function denyPendingAction(action, actor, options = {}) {
  const now = options.now ? new Date(options.now) : new Date();
  const normalizedAction = { ...action, id: normalizeActionId(action.id) };

  if (!isActionId(normalizedAction.id)) {
    return err("ACTION_ID_INVALID", "Pending action has an invalid action ID.", {
      actionId: normalizedAction.id
    });
  }

  if (normalizedAction.status !== "pending") {
    return err("ACTION_NOT_PENDING", "Only pending actions can be denied.", {
      actionId: normalizedAction.id,
      status: normalizedAction.status
    });
  }

  return ok({
    action: {
      ...normalizedAction,
      status: "denied",
      deniedBy: actor && actor.id ? actor.id : "unknown",
      deniedAt: now.toISOString(),
      denialReason: options.reason || null
    },
    auditEvent: {
      time: now.toISOString(),
      actor: actor && actor.id ? actor.id : "unknown",
      source: actor && actor.source ? actor.source : "unknown",
      eventType: "action_denied",
      actionId: normalizedAction.id,
      command: normalizedAction.command,
      result: "denied"
    }
  });
}

module.exports = {
  ACTION_ID_PATTERN,
  createActionId,
  createPendingAction,
  approvePendingAction,
  denyPendingAction,
  isActionId,
  normalizeActionId
};
