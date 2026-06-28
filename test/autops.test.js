"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

const {
  approvePendingAction,
  buildLogsCommand,
  classifyShellCommand,
  createPendingAction,
  denyPendingAction,
  routeCommand
} = require("../src/autops");

test("router rejects container-name approvals and requires action IDs", () => {
  const result = routeCommand({ chatInput: "!approve website" });

  assert.equal(result.ok, false);
  assert.equal(result.error.code, "ACTION_ID_REQUIRED");
});

test("router accepts action-ID approvals", () => {
  const result = routeCommand({
    chatInput: "!approve ACT-1001",
    source: "discord",
    user_role: "admin"
  });

  assert.equal(result.ok, true);
  assert.equal(result.route, "approve");
  assert.equal(result.action_id, "ACT-1001");
});

test("logs command builds a bounded read-only docker logs command", () => {
  const result = routeCommand({
    chatInput: "!logs website 9999"
  });

  assert.equal(result.ok, true);
  assert.equal(result.route, "logs");
  assert.equal(result.command, "docker logs website --tail 500");
  assert.equal(result.lines, 500);
  assert.equal(result.requiresApproval, false);
});

test("policy blocks shell control operators", () => {
  const result = classifyShellCommand("docker logs website --tail 20 | cat");

  assert.equal(result.ok, false);
  assert.equal(result.error.code, "COMMAND_BLOCKED");
});

test("policy blocks destructive commands", () => {
  const result = classifyShellCommand("rm -rf /");

  assert.equal(result.ok, false);
  assert.equal(result.error.code, "COMMAND_BLOCKED");
});

test("policy enforces target allowlist", () => {
  const result = classifyShellCommand("docker restart unknown", {
    allowedTargets: ["website"]
  });

  assert.equal(result.ok, false);
  assert.equal(result.error.code, "TARGET_NOT_ALLOWED");
});

test("policy classifies read-only commands", () => {
  const result = classifyShellCommand("docker logs website --tail 20", {
    allowedTargets: ["website"]
  });

  assert.equal(result.ok, true);
  assert.equal(result.risk, "read_only");
  assert.equal(result.requiresApproval, false);
});

test("policy classifies docker start as medium-risk approval command", () => {
  const result = classifyShellCommand("docker start website", {
    allowedTargets: ["website"]
  });

  assert.equal(result.ok, true);
  assert.equal(result.risk, "medium");
  assert.equal(result.requiresApproval, true);
});

test("buildLogsCommand rejects invalid container names", () => {
  const result = buildLogsCommand("website;reboot", 20);

  assert.equal(result.ok, false);
  assert.equal(result.error.code, "TARGET_INVALID");
});

test("createPendingAction creates medium-risk approval records", () => {
  const result = createPendingAction(
    {
      sequence: "1001",
      command: "docker restart website",
      reason: "HTTP check failed.",
      requestedBy: "operator_01"
    },
    {
      now: "2026-06-27T00:00:00.000Z",
      policy: { allowedTargets: ["website"] }
    }
  );

  assert.equal(result.ok, true);
  assert.equal(result.action.id, "ACT-1001");
  assert.equal(result.action.status, "pending");
  assert.equal(result.action.riskLevel, "medium");
  assert.equal(result.action.container, "website");
});

test("read-only commands do not create pending actions", () => {
  const result = createPendingAction({
    command: "docker logs website --tail 20"
  });

  assert.equal(result.ok, false);
  assert.equal(result.error.code, "ACTION_NOT_REQUIRED");
});

test("createPendingAction rejects invalid supplied action IDs", () => {
  const result = createPendingAction({
    id: "website",
    command: "docker restart website"
  });

  assert.equal(result.ok, false);
  assert.equal(result.error.code, "ACTION_ID_INVALID");
});

test("operator cannot approve medium-risk action", () => {
  const pending = createPendingAction(
    {
      sequence: "1002",
      command: "docker restart website"
    },
    {
      now: "2026-06-27T00:00:00.000Z"
    }
  ).action;

  const result = approvePendingAction(
    pending,
    { id: "operator_01", role: "operator", source: "dashboard" },
    { now: "2026-06-27T00:01:00.000Z" }
  );

  assert.equal(result.ok, false);
  assert.equal(result.error.code, "APPROVAL_FORBIDDEN");
});

test("admin can approve medium-risk action and gets audit event", () => {
  const pending = createPendingAction(
    {
      sequence: "1003",
      command: "docker restart website"
    },
    {
      now: "2026-06-27T00:00:00.000Z",
      policy: { allowedTargets: ["website"] }
    }
  ).action;

  const result = approvePendingAction(
    pending,
    { id: "admin_01", role: "admin", source: "dashboard" },
    {
      now: "2026-06-27T00:01:00.000Z",
      policy: { allowedTargets: ["website"] }
    }
  );

  assert.equal(result.ok, true);
  assert.equal(result.action.status, "approved");
  assert.equal(result.action.approvedBy, "admin_01");
  assert.equal(result.auditEvent.eventType, "action_approved");
});

test("expired actions cannot be approved", () => {
  const pending = createPendingAction(
    {
      sequence: "1004",
      command: "docker restart website"
    },
    {
      now: "2026-06-27T00:00:00.000Z",
      ttlMs: 1000
    }
  ).action;

  const result = approvePendingAction(
    pending,
    { id: "admin_01", role: "admin" },
    { now: "2026-06-27T00:00:02.000Z" }
  );

  assert.equal(result.ok, false);
  assert.equal(result.error.code, "ACTION_EXPIRED");
});

test("denyPendingAction persists denial state and audit event", () => {
  const pending = createPendingAction(
    {
      sequence: "1005",
      command: "docker restart website"
    },
    {
      now: "2026-06-27T00:00:00.000Z"
    }
  ).action;

  const result = denyPendingAction(
    pending,
    { id: "admin_01", role: "admin", source: "dashboard" },
    {
      now: "2026-06-27T00:01:00.000Z",
      reason: "Manual check showed service recovered."
    }
  );

  assert.equal(result.ok, true);
  assert.equal(result.action.status, "denied");
  assert.equal(result.action.deniedBy, "admin_01");
  assert.equal(result.auditEvent.eventType, "action_denied");
});
