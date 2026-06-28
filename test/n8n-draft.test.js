"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const draftPath = path.join(root, "workflows/autops-main.action-id-draft.json");
const healthDraftPath = path.join(root, "workflows/autops-health-check.action-id-draft.json");

function loadDraft() {
  return JSON.parse(fs.readFileSync(draftPath, "utf8"));
}

function loadHealthDraft() {
  return JSON.parse(fs.readFileSync(healthDraftPath, "utf8"));
}

function getNode(workflow, name) {
  const node = workflow.nodes.find((item) => item.name === name);
  assert.ok(node, `Expected node '${name}' to exist`);
  return node;
}

test("draft workflow is inactive and records migration metadata", () => {
  const workflow = loadDraft();

  assert.equal(workflow.active, false);
  assert.equal(workflow.meta.autopsMigration.generatedBy, "scripts/build-n8n-action-id-draft.js");
  assert.match(
    workflow.meta.autopsMigration.source,
    /(Old code\/AutOps\/n8n Workflows\/AutOps Main \(1\)\.json|workflows\/source\/teammate\/AutOps Main \(1\)\.json|docs\/reference\/autops-main\.n8n\.json)/
  );
});

test("draft command router requires action IDs for approval commands", () => {
  const workflow = loadDraft();
  const code = getNode(workflow, "Command Router").parameters.jsCode;

  assert.match(code, /ACTION_ID_REQUIRED/);
  assert.match(code, /!\$\{command\} ACT-1001/);
  assert.doesNotMatch(code, /Please specify a container name/);
  assert.doesNotMatch(code, /route: 'approve', container/);
});

test("draft normalizes Discord identity fields needed for approval", () => {
  const workflow = loadDraft();
  const editFields = getNode(workflow, "Edit Fields");
  const assignments = editFields.parameters.assignments.assignments;
  const byName = new Map(assignments.map((assignment) => [assignment.name, assignment]));

  assert.equal(byName.get("source").value, "={{ $json.body.source || 'discord' }}");
  assert.match(byName.get("user_id").value, /\$json\.body\.user_id/);
  assert.match(byName.get("user_role").value, /\$json\.body\.user_role/);
});

test("draft validation looks up pending actions by action ID", () => {
  const workflow = loadDraft();
  const code = getNode(workflow, "Validate Pending").parameters.jsCode;

  assert.match(code, /row\.json\.id \|\| row\.json\.action_id \|\| row\.json\.actionId/);
  assert.match(code, /ACTION_NOT_FOUND/);
  assert.match(code, /USER_ROLE_REQUIRED/);
  assert.match(code, /classifyCommand/);
  assert.match(code, /route: 'deny'/);
});

test("draft approval replies are action-ID aware", () => {
  const workflow = loadDraft();
  const code = getNode(workflow, "Build Approve Reply").parameters.jsCode;

  assert.match(code, /action_id/);
  assert.match(code, /action_executed/);
  assert.doesNotMatch(code, /delete staticData\.pendingActions/);
});

test("draft persists approval lifecycle status before Discord replies", () => {
  const workflow = loadDraft();
  const approved = getNode(workflow, "Update Pending Approved");
  const execution = getNode(workflow, "Update Pending Execution Result");
  const denied = getNode(workflow, "Update Pending Denied");
  const switchNode = getNode(workflow, "Switch");
  const approveReply = getNode(workflow, "Route 1 (approve)");
  const genericReply = getNode(workflow, "Route 3 (reply)");
  const ssh = getNode(workflow, "Call 'SSH_n8n_Server'");

  assert.equal(approved.parameters.operation, "update");
  assert.equal(execution.parameters.operation, "update");
  assert.equal(denied.parameters.operation, "update");
  assert.equal(approved.parameters.filters.conditions[0].keyName, "id");
  assert.equal(approved.parameters.filters.conditions[0].keyValue, "={{ $json.action_id }}");
  assert.equal(approved.parameters.columns.value.status, "approved");
  assert.equal(execution.parameters.columns.value.status, "={{ $json.status_update }}");
  assert.equal(denied.parameters.columns.value.status, "denied");
  assert.equal(approved.parameters.columns.value.last_audit_event, "={{ JSON.stringify($json.audit_event) }}");
  assert.equal(execution.alwaysOutputData, true);
  assert.equal(denied.alwaysOutputData, true);
  assert.equal(ssh.parameters.workflowInputs.value.command, "={{ $('Validate Pending').first().json.command }}");

  const routes = switchNode.parameters.rules.values.map((rule) => {
    return rule.conditions.conditions[0].rightValue;
  });
  const denyIndex = routes.indexOf("deny");
  const approveIndex = routes.indexOf("approve");
  assert.notEqual(denyIndex, -1);
  assert.equal(workflow.connections.Switch.main[approveIndex][0].node, "Update Pending Approved");
  assert.equal(workflow.connections.Switch.main[denyIndex][0].node, "Update Pending Denied");
  assert.equal(workflow.connections["Build Approve Reply"].main[0][0].node, "Update Pending Execution Result");
  assert.equal(workflow.connections["Update Pending Execution Result"].main[0][0].node, "Route 1 (approve)");
  assert.equal(workflow.connections["Update Pending Denied"].main[0][0].node, "Route 3 (reply)");
  assert.equal(
    approveReply.parameters.bodyParameters.parameters[0].value,
    "={{ $('Build Approve Reply').item.json.reply }}"
  );
  assert.match(genericReply.parameters.bodyParameters.parameters[0].value, /\$json\.reply/);
});

test("health-check draft creates action-ID pending actions", () => {
  const workflow = loadHealthDraft();
  const parseCode = getNode(workflow, "Parse Container Status").parameters.jsCode;
  const upsert = getNode(workflow, "Upsert row(s)").parameters;

  assert.equal(workflow.active, false);
  assert.match(
    workflow.meta.autopsMigration.source,
    /(Old code\/AutOps\/n8n Workflows\/AutOps Health Check \(1\)\.json|workflows\/source\/teammate\/AutOps Health Check \(1\)\.json)/
  );
  assert.match(parseCode, /ACT-\$\{safeIdPart\(container\.name\)\}-START/);
  assert.equal(upsert.filters.conditions[0].keyName, "id");
  assert.equal(upsert.filters.conditions[0].keyValue, "={{ $json.action_id }}");
  assert.equal(upsert.columns.value.command, "={{ $json.command }}");
  assert.equal(upsert.columns.value.risk_level, "={{ $json.risk_level }}");
});

test("health-check draft Discord alert tells users to approve by action ID", () => {
  const workflow = loadHealthDraft();
  const code = getNode(workflow, "Build Discord Embed").parameters.jsCode;

  assert.match(code, /Use action IDs for approvals/);
  assert.match(code, /!approve \$\{container\.action_id\}/);
  assert.doesNotMatch(code, /!approve <name>/);
});

test("n8n import readiness checker reports required pending action columns", () => {
  const output = execFileSync("node", ["scripts/check-n8n-import-readiness.js"], {
    cwd: root,
    encoding: "utf8"
  });

  assert.match(output, /n8n import readiness: PASS/);
  assert.match(output, /- action_id/);
  assert.match(output, /- approved_at/);
  assert.match(output, /- denied_at/);
  assert.match(output, /- executed_at/);
  assert.match(output, /- failed_at/);
  assert.match(output, /- last_audit_event/);
});

test("n8n migration scope checker limits generated workflow changes", () => {
  const output = execFileSync("node", ["scripts/check-n8n-migration-scope.js"], {
    cwd: root,
    encoding: "utf8"
  });

  assert.match(output, /n8n migration scope: PASS/);
  assert.match(output, /main source: Old code\/AutOps\/n8n Workflows\/AutOps Main \(1\)\.json/);
  assert.match(output, /Update Pending Approved/);
  assert.match(output, /Update Pending Execution Result/);
  assert.match(output, /Update Pending Denied/);
  assert.match(output, /health-check source: Old code\/AutOps\/n8n Workflows\/AutOps Health Check \(1\)\.json/);
});

test("n8n import package contains inactive draft manifest", () => {
  execFileSync("node", ["scripts/prepare-n8n-import-package.js"], {
    cwd: root,
    encoding: "utf8"
  });

  const manifestPath = path.join(root, "artifacts/n8n-import/manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const files = manifest.files.map((file) => file.importFile).sort();

  assert.equal(manifest.status, "inactive-review-only");
  assert.deepEqual(files, [
    "AutOps Health Check - Action ID Draft.json",
    "AutOps Main - Action ID Draft.json"
  ]);
  assert.ok(manifest.requiredPendingActionsColumns.includes("action_id"));
  assert.ok(manifest.requiredPendingActionsColumns.includes("approved_at"));
  assert.ok(manifest.requiredPendingActionsColumns.includes("denied_at"));
  assert.ok(manifest.requiredPendingActionsColumns.includes("last_audit_event"));
  assert.equal(manifest.files.every((file) => file.active === false), true);
});
