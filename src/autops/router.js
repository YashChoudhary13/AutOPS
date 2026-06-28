"use strict";

const { ok, err } = require("./errors");
const { buildLogsCommand, classifyShellCommand, isSafeToken } = require("./policy");
const { isActionId, normalizeActionId } = require("./actions");

function normalizeInput(input, options = {}) {
  const now = options.now ? new Date(options.now).toISOString() : new Date().toISOString();

  return {
    source: input.source || "unknown",
    user_id: input.user_id || input.userId || null,
    user_role: input.user_role || input.userRole || "viewer",
    sessionId: input.sessionId || input.channel_id || input.channelId || null,
    channel_id: input.channel_id || input.channelId || null,
    chatInput: String(input.chatInput || input.message || "").trim(),
    command_type: input.command_type || input.commandType || null,
    target: input.target || null,
    action_id: input.action_id || input.actionId || null,
    request_id: input.request_id || input.requestId || null,
    received_at: input.received_at || input.receivedAt || now
  };
}

function parseCommand(input) {
  const normalized = normalizeInput(input);
  const raw = normalized.chatInput;
  const lower = raw.toLowerCase();
  const tokens = raw.split(/\s+/).filter(Boolean);
  const commandToken = tokens[0] || "";
  const command = commandToken.startsWith("!") ? commandToken.slice(1).toLowerCase() : (normalized.command_type || "").toLowerCase();

  if (!command) {
    return ok({
      type: "ai",
      raw,
      command: null,
      args: tokens
    });
  }

  if (!commandToken.startsWith("!") && normalized.command_type) {
    return ok({
      type: "command",
      raw,
      command,
      args: normalized.target ? [normalized.target] : tokens.slice(1)
    });
  }

  if (!commandToken.startsWith("!")) {
    return ok({
      type: "ai",
      raw,
      command: null,
      args: tokens
    });
  }

  return ok({
    type: "command",
    raw,
    command,
    args: tokens.slice(1)
  });
}

function requireTarget(parsed, input, example) {
  const target = input.target || parsed.args[0] || null;

  if (!target) {
    return err("TARGET_REQUIRED", "Please specify a target.", {
      example
    });
  }

  if (!isSafeToken(target) || String(target).includes("/")) {
    return err("TARGET_INVALID", "Target contains unsupported characters.", {
      target
    });
  }

  return ok({ target });
}

function routeCommand(rawInput, options = {}) {
  const input = normalizeInput(rawInput, options);
  const parsedResult = parseCommand(input);

  if (!parsedResult.ok) {
    return parsedResult;
  }

  const parsed = parsedResult;

  if (parsed.type === "ai") {
    return ok({
      ...input,
      route: "ai",
      risk: "unknown",
      requiresApproval: false
    });
  }

  switch (parsed.command) {
    case "approve": {
      const actionId = normalizeActionId(input.action_id || parsed.args[0]);
      if (!isActionId(actionId)) {
        return err("ACTION_ID_REQUIRED", "Approve requires an action ID like ACT-1001.", {
          example: "!approve ACT-1001"
        });
      }
      return ok({ ...input, route: "approve", action_id: actionId, requiresApproval: false });
    }

    case "deny": {
      const actionId = normalizeActionId(input.action_id || parsed.args[0]);
      if (!isActionId(actionId)) {
        return err("ACTION_ID_REQUIRED", "Deny requires an action ID like ACT-1001.", {
          example: "!deny ACT-1001"
        });
      }
      return ok({ ...input, route: "deny", action_id: actionId, requiresApproval: false });
    }

    case "logs": {
      const targetResult = requireTarget(parsed, input, "!logs website 100");
      if (!targetResult.ok) {
        return targetResult;
      }

      const lines = parsed.args[1] || 20;
      const logsCommand = buildLogsCommand(targetResult.target, lines);
      if (!logsCommand.ok) {
        return logsCommand;
      }

      const policy = classifyShellCommand(logsCommand.command, options.policy || {});
      if (!policy.ok) {
        return policy;
      }

      return ok({
        ...input,
        route: "logs",
        target: targetResult.target,
        container: targetResult.target,
        command: logsCommand.command,
        lines: logsCommand.lines,
        risk: policy.risk,
        requiresApproval: false
      });
    }

    case "status":
      return ok({ ...input, route: "status", risk: "read_only", requiresApproval: false });

    case "diagnose": {
      const targetResult = requireTarget(parsed, input, "!diagnose website");
      if (!targetResult.ok) {
        return targetResult;
      }
      return ok({
        ...input,
        route: "diagnose",
        target: targetResult.target,
        risk: "read_only",
        requiresApproval: false
      });
    }

    case "incidents":
      return ok({ ...input, route: "incidents", risk: "read_only", requiresApproval: false });

    case "incident": {
      const incidentId = parsed.args[0] || input.target;
      if (!incidentId) {
        return err("INCIDENT_ID_REQUIRED", "Incident lookup requires an incident ID.", {
          example: "!incident INC-1001"
        });
      }
      return ok({ ...input, route: "incident", incident_id: incidentId, risk: "read_only", requiresApproval: false });
    }

    case "deploy":
    case "rollback":
    case "backup":
    case "assign-url":
    case "runbook":
    case "network":
    case "router":
    case "memory":
      return ok({
        ...input,
        route: "ai",
        command_type: parsed.command,
        risk: "requires_planning",
        requiresApproval: true,
        note: "Command recognized but not executable by the current router implementation."
      });

    default:
      return err("COMMAND_UNSUPPORTED", `Command '${parsed.command}' is not supported by the router.`, {
        command: parsed.command
      });
  }
}

module.exports = {
  normalizeInput,
  parseCommand,
  routeCommand
};

