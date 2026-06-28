"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const mainDraftPath = path.join(root, "workflows/autops-main.action-id-draft.json");
const healthDraftPath = path.join(root, "workflows/autops-health-check.action-id-draft.json");

const REQUIRED_MAIN_NODES = [
  "Command Router",
  "Get Pending Action",
  "Validate Pending",
  "Update Pending Approved",
  "Update Pending Execution Result",
  "Update Pending Denied",
  "Call 'SSH_n8n_Server'",
  "Build Approve Reply",
  "Route 1 (approve)",
  "Route 3 (reply)"
];

const REQUIRED_HEALTH_NODES = [
  "Parse Container Status",
  "Build Discord Embed",
  "Upsert row(s)"
];

function loadJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function node(workflow, name) {
  return workflow.nodes.find((item) => item.name === name);
}

function assertNode(workflow, name) {
  const found = node(workflow, name);
  assert(found, `Missing required node: ${name}`);
  return found;
}

function tableColumns(workflows) {
  const columns = new Set();

  for (const workflow of workflows) {
    for (const item of workflow.nodes) {
      if (item.type !== "n8n-nodes-base.dataTable") {
        continue;
      }

      const value = item.parameters && item.parameters.columns && item.parameters.columns.value;
      for (const column of Object.keys(value || {})) {
        columns.add(column);
      }
    }
  }

  return [...columns].sort();
}

function switchRouteIndex(workflow, route) {
  const switchNode = assertNode(workflow, "Switch");
  const values = switchNode.parameters.rules.values;

  return values.findIndex((rule) => {
    const conditions = (rule.conditions && rule.conditions.conditions) || [];
    return conditions.some((condition) => condition.rightValue === route);
  });
}

function connectedTo(workflow, source, outputIndex) {
  return (
    workflow.connections[source] &&
    workflow.connections[source].main &&
    workflow.connections[source].main[outputIndex] &&
    workflow.connections[source].main[outputIndex][0] &&
    workflow.connections[source].main[outputIndex][0].node
  );
}

function assertDataTableUpdate(nodeName, workflow, expectedStatus) {
  const updateNode = assertNode(workflow, nodeName);
  assert(updateNode.type === "n8n-nodes-base.dataTable", `${nodeName} must be a Data Table node.`);
  assert(updateNode.parameters.operation === "update", `${nodeName} must update pending_actions.`);
  assert(updateNode.alwaysOutputData === true, `${nodeName} must keep output data for downstream replies.`);

  const filters = updateNode.parameters.filters.conditions;
  assert(filters[0].keyName === "id", `${nodeName} must filter by action ID column id.`);
  assert(filters[0].keyValue === "={{ $json.action_id }}", `${nodeName} must use the routed action_id.`);
  assert(
    updateNode.parameters.dataTableId.cachedResultName === "pending_actions",
    `${nodeName} must target pending_actions.`
  );

  if (expectedStatus) {
    assert(
      updateNode.parameters.columns.value.status === expectedStatus,
      `${nodeName} must write status ${expectedStatus}.`
    );
  }
}

function validateDiscordNormalization(workflow) {
  const editFields = assertNode(workflow, "Edit Fields");
  const assignments = editFields.parameters.assignments.assignments;
  const assignmentNames = new Set(assignments.map((assignment) => assignment.name));

  for (const name of ["chatInput", "channel_id", "sessionId", "user_id", "user_role", "source"]) {
    assert(assignmentNames.has(name), `Edit Fields must normalize ${name}.`);
  }
}

function validateMainDraft(workflow) {
  assert(workflow.active === false, "Main draft must be inactive before import.");
  assert(workflow.meta && workflow.meta.autopsMigration, "Main draft must include migration metadata.");

  for (const name of REQUIRED_MAIN_NODES) {
    assertNode(workflow, name);
  }

  validateDiscordNormalization(workflow);

  const routerCode = assertNode(workflow, "Command Router").parameters.jsCode;
  const validateCode = assertNode(workflow, "Validate Pending").parameters.jsCode;
  assert(routerCode.includes("ACTION_ID_REQUIRED"), "Command Router must require action IDs.");
  assert(validateCode.includes("classifyCommand"), "Validate Pending must enforce command policy.");
  assert(validateCode.includes("route: 'deny'"), "Validate Pending must route valid deny commands.");

  assertDataTableUpdate("Update Pending Approved", workflow, "approved");
  assertDataTableUpdate("Update Pending Execution Result", workflow, "={{ $json.status_update }}");
  assertDataTableUpdate("Update Pending Denied", workflow, "denied");

  const approveIndex = switchRouteIndex(workflow, "approve");
  const denyIndex = switchRouteIndex(workflow, "deny");
  const logsIndex = switchRouteIndex(workflow, "logs");
  assert(approveIndex >= 0, "Switch must include approve route.");
  assert(denyIndex >= 0, "Switch must include deny route.");
  assert(logsIndex >= 0, "Switch must include logs route.");
  assert(
    connectedTo(workflow, "Switch", approveIndex) === "Update Pending Approved",
    "Approve route must persist approved status before SSH."
  );
  assert(
    connectedTo(workflow, "Switch", denyIndex) === "Update Pending Denied",
    "Deny route must persist denied status before Discord reply."
  );
  assert(
    connectedTo(workflow, "Build Approve Reply", 0) === "Update Pending Execution Result",
    "Approval reply builder must feed execution-result persistence."
  );
  assert(
    connectedTo(workflow, "Update Pending Execution Result", 0) === "Route 1 (approve)",
    "Execution-result persistence must feed approval Discord reply."
  );
}

function validateHealthDraft(workflow) {
  assert(workflow.active === false, "Health-check draft must be inactive before import.");
  assert(workflow.meta && workflow.meta.autopsMigration, "Health-check draft must include migration metadata.");

  for (const name of REQUIRED_HEALTH_NODES) {
    assertNode(workflow, name);
  }

  const parseCode = assertNode(workflow, "Parse Container Status").parameters.jsCode;
  const embedCode = assertNode(workflow, "Build Discord Embed").parameters.jsCode;
  const upsert = assertNode(workflow, "Upsert row(s)");

  assert(parseCode.includes("ACT-${safeIdPart(container.name)}-START"), "Health check must create action IDs.");
  assert(embedCode.includes("!approve ${container.action_id}"), "Discord alert must approve by action ID.");
  assert(upsert.parameters.operation === "upsert", "Health check must upsert pending actions.");
  assert(upsert.parameters.filters.conditions[0].keyName === "id", "Health check upsert must match by id.");
  assert(
    upsert.parameters.filters.conditions[0].keyValue === "={{ $json.action_id }}",
    "Health check upsert must match the action_id value."
  );
}

function main() {
  const mainDraft = loadJson(mainDraftPath);
  const healthDraft = loadJson(healthDraftPath);

  validateMainDraft(mainDraft);
  validateHealthDraft(healthDraft);

  const columns = tableColumns([mainDraft, healthDraft]);

  console.log("n8n import readiness: PASS");
  console.log(`Main source: ${mainDraft.meta.autopsMigration.source}`);
  console.log(`Health source: ${healthDraft.meta.autopsMigration.source}`);
  console.log("Required pending_actions columns:");
  for (const column of columns) {
    console.log(`- ${column}`);
  }
}

main();
