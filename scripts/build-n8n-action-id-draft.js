"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const snippetDir = path.join(root, "workflows/n8n-code");

const mainSourceCandidates = [
  path.join(root, "Old code/AutOps/n8n Workflows/AutOps Main (1).json"),
  path.join(root, "workflows/source/teammate/AutOps Main (1).json"),
  path.join(root, "docs/reference/autops-main.n8n.json")
];

const healthSourceCandidates = [
  path.join(root, "Old code/AutOps/n8n Workflows/AutOps Health Check (1).json"),
  path.join(root, "workflows/source/teammate/AutOps Health Check (1).json")
];

const mainOutputPath = path.join(root, "workflows/autops-main.action-id-draft.json");
const healthOutputPath = path.join(root, "workflows/autops-health-check.action-id-draft.json");

const mainReplacements = new Map([
  ["Command Router", "command-router.js"],
  ["Validate Pending", "validate-pending-action.js"],
  ["Build Approve Reply", "build-approve-reply.js"],
  ["Build Logs Reply", "build-logs-reply.js"]
]);

const healthReplacements = new Map([
  ["Parse Container Status", "health-parse-container-status.js"],
  ["Build Discord Embed", "health-build-discord-embed.js"]
]);

function readSnippet(file) {
  return fs.readFileSync(path.join(snippetDir, file), "utf8").trimEnd();
}

function resolveSourcePath(sourceCandidates, label, required = true) {
  const sourcePath = sourceCandidates.find((candidate) => fs.existsSync(candidate));

  if (!sourcePath && required) {
    throw new Error(`No ${label} source workflow found. Checked: ${sourceCandidates.join(", ")}`);
  }

  return sourcePath;
}

function markDraft(workflow, sourcePath, purpose) {
  workflow.name = `${workflow.name} - Action ID Draft`;
  workflow.active = false;
  workflow.meta = {
    ...(workflow.meta || {}),
    autopsMigration: {
      source: path.relative(root, sourcePath),
      generatedBy: "scripts/build-n8n-action-id-draft.js",
      purpose,
      generatedAt: new Date().toISOString()
    }
  };
}

function replaceCodeNodes(workflow, replacements) {
  const replaced = [];

  for (const node of workflow.nodes) {
    const snippet = replacements.get(node.name);
    if (!snippet) {
      continue;
    }

    node.parameters = {
      ...(node.parameters || {}),
      jsCode: readSnippet(snippet)
    };
    replaced.push(node.name);
  }

  return replaced;
}

function assertReplacements(replacements, replaced, label) {
  const missing = [...replacements.keys()].filter((name) => !replaced.includes(name));
  if (missing.length > 0) {
    throw new Error(`Missing expected ${label} workflow nodes: ${missing.join(", ")}`);
  }
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function findNode(workflow, name) {
  return workflow.nodes.find((node) => node.name === name);
}

function assertNode(workflow, name) {
  const node = findNode(workflow, name);
  if (!node) {
    throw new Error(`Missing expected workflow node: ${name}`);
  }
  return node;
}

function schemaFor(fields) {
  return fields.map((id) => ({
    id,
    displayName: id,
    required: false,
    defaultMatch: false,
    display: true,
    type: "string",
    readOnly: false,
    removed: false
  }));
}

function dataTableReference(workflow) {
  return clone(assertNode(workflow, "Get Pending Action").parameters.dataTableId);
}

function createDataTableUpdateNode(workflow, name, position, value) {
  const fields = Object.keys(value);

  return {
    parameters: {
      operation: "update",
      dataTableId: dataTableReference(workflow),
      filters: {
        conditions: [
          {
            keyName: "id",
            keyValue: "={{ $json.action_id }}"
          }
        ]
      },
      columns: {
        mappingMode: "defineBelow",
        value,
        matchingColumns: [],
        schema: schemaFor(fields),
        attemptToConvertTypes: false,
        convertFieldsToString: false
      },
      options: {}
    },
    type: "n8n-nodes-base.dataTable",
    typeVersion: 1.1,
    alwaysOutputData: true,
    position,
    id: `autops-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
    name
  };
}

function upsertNode(workflow, node) {
  const existingIndex = workflow.nodes.findIndex((item) => item.name === node.name);
  if (existingIndex >= 0) {
    workflow.nodes[existingIndex] = node;
    return;
  }

  workflow.nodes.push(node);
}

function connectMain(workflow, source, outputIndex, target) {
  workflow.connections[source] = workflow.connections[source] || {};
  workflow.connections[source].main = workflow.connections[source].main || [];
  workflow.connections[source].main[outputIndex] = [
    {
      node: target,
      type: "main",
      index: 0
    }
  ];
}

function setHttpContentExpression(workflow, nodeName, expression) {
  const node = assertNode(workflow, nodeName);
  const parameters = node.parameters.bodyParameters && node.parameters.bodyParameters.parameters;
  const content = parameters && parameters.find((item) => item.name === "content");

  if (!content) {
    throw new Error(`Missing Discord content parameter on ${nodeName}`);
  }

  content.value = expression;
}

function upsertAssignment(node, name, value, type = "string") {
  const assignments = node.parameters.assignments && node.parameters.assignments.assignments;
  if (!assignments) {
    throw new Error(`Missing assignments on ${node.name}`);
  }

  const existing = assignments.find((assignment) => assignment.name === name);
  if (existing) {
    existing.value = value;
    existing.type = type;
    return;
  }

  assignments.push({
    id: `autops-normalize-${name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`,
    name,
    value,
    type
  });
}

function updateDiscordNormalization(workflow) {
  const node = assertNode(workflow, "Edit Fields");

  upsertAssignment(node, "user_id", "={{ $json.body.user_id || $json.body.userId || $json.body.author?.id || 'unknown' }}");
  upsertAssignment(node, "user_role", "={{ $json.body.user_role || $json.body.userRole || $json.body.role || '' }}");
  upsertAssignment(node, "source", "={{ $json.body.source || 'discord' }}");
}

function addSwitchRule(workflow, route) {
  const node = assertNode(workflow, "Switch");
  const values = node.parameters.rules.values;
  const exists = values.some((rule) => {
    const conditions = (rule.conditions && rule.conditions.conditions) || [];
    return conditions.some((condition) => condition.rightValue === route);
  });

  if (exists) {
    return values.findIndex((rule) => {
      const conditions = (rule.conditions && rule.conditions.conditions) || [];
      return conditions.some((condition) => condition.rightValue === route);
    });
  }

  values.push({
    conditions: {
      options: {
        caseSensitive: true,
        leftValue: "",
        typeValidation: "strict",
        version: 3
      },
      conditions: [
        {
          id: `autops-route-${route}`,
          leftValue: "={{ $json.route }}",
          rightValue: route,
          operator: {
            type: "string",
            operation: "equals",
            name: "filter.operator.equals"
          }
        }
      ],
      combinator: "and"
    }
  });

  return values.length - 1;
}

function updateMainWorkflowPersistence(workflow) {
  assertNode(workflow, "Get Pending Action");
  assertNode(workflow, "Validate Pending");
  assertNode(workflow, "Switch");

  upsertNode(
    workflow,
    createDataTableUpdateNode(workflow, "Update Pending Approved", [-976, 176], {
      status: "approved",
      approved_at: "={{ $now.toISO() }}",
      approved_by: "={{ $json.audit_event.actor }}",
      audit_event_type: "={{ $json.audit_event.event_type }}",
      audit_actor: "={{ $json.audit_event.actor }}",
      audit_source: "={{ $json.audit_event.source }}",
      audit_command: "={{ $json.audit_event.command }}",
      audit_result: "={{ $json.audit_event.result }}",
      last_audit_event: "={{ JSON.stringify($json.audit_event) }}",
      updated_at: "={{ $now.toISO() }}"
    })
  );

  upsertNode(
    workflow,
    createDataTableUpdateNode(workflow, "Update Pending Execution Result", [192, 176], {
      status: "={{ $json.status_update }}",
      executed_at: "={{ $json.status_update === 'executed' ? $now.toISO() : '' }}",
      failed_at: "={{ $json.status_update === 'failed' ? $now.toISO() : '' }}",
      result: "={{ $json.status_update }}",
      audit_event_type: "={{ $json.audit_event.event_type }}",
      audit_actor: "={{ $json.audit_event.actor }}",
      audit_source: "={{ $json.audit_event.source }}",
      audit_command: "={{ $json.audit_event.command }}",
      audit_result: "={{ $json.audit_event.result }}",
      last_audit_event: "={{ JSON.stringify($json.audit_event) }}",
      last_reply: "={{ $json.reply }}",
      updated_at: "={{ $now.toISO() }}"
    })
  );

  upsertNode(
    workflow,
    createDataTableUpdateNode(workflow, "Update Pending Denied", [-656, 720], {
      status: "denied",
      denied_at: "={{ $now.toISO() }}",
      denied_by: "={{ $json.audit_event.actor }}",
      audit_event_type: "={{ $json.audit_event.event_type }}",
      audit_actor: "={{ $json.audit_event.actor }}",
      audit_source: "={{ $json.audit_event.source }}",
      audit_command: "={{ $json.audit_event.command }}",
      audit_result: "={{ $json.audit_event.result }}",
      last_audit_event: "={{ JSON.stringify($json.audit_event) }}",
      last_reply: "={{ $json.reply }}",
      updated_at: "={{ $now.toISO() }}"
    })
  );

  const approveIndex = addSwitchRule(workflow, "approve");
  const logsIndex = addSwitchRule(workflow, "logs");
  const replyIndex = addSwitchRule(workflow, "reply");
  const denyIndex = addSwitchRule(workflow, "deny");

  connectMain(workflow, "Switch", approveIndex, "Update Pending Approved");
  connectMain(workflow, "Update Pending Approved", 0, "Call 'SSH_n8n_Server'");
  connectMain(workflow, "Call 'SSH_n8n_Server'", 0, "Build Approve Reply");
  connectMain(workflow, "Build Approve Reply", 0, "Update Pending Execution Result");
  connectMain(workflow, "Update Pending Execution Result", 0, "Route 1 (approve)");
  connectMain(workflow, "Switch", logsIndex, "Call 'SSH_n8n_Server'1");
  connectMain(workflow, "Switch", replyIndex, "Route 3 (reply)");
  connectMain(workflow, "Switch", denyIndex, "Update Pending Denied");
  connectMain(workflow, "Update Pending Denied", 0, "Route 3 (reply)");

  assertNode(workflow, "Call 'SSH_n8n_Server'").parameters.workflowInputs.value.command =
    "={{ $('Validate Pending').first().json.command }}";
  assertNode(workflow, "Route 1 (approve)").position = [416, 176];

  setHttpContentExpression(workflow, "Route 1 (approve)", "={{ $('Build Approve Reply').item.json.reply }}");
  setHttpContentExpression(workflow, "Route 2 (logs)", "={{ $('Build Logs Reply').item.json.reply }}");
  setHttpContentExpression(
    workflow,
    "Route 3 (reply)",
    "={{ $json.reply || $('Validate Pending').item.json.reply || $('Command Router').item.json.reply }}"
  );
}

function updateHealthCheckUpsert(workflow) {
  const node = workflow.nodes.find((item) => item.name === "Upsert row(s)");
  if (!node) {
    throw new Error("Missing expected health-check node: Upsert row(s)");
  }

  node.parameters = {
    ...(node.parameters || {}),
    operation: "upsert",
    filters: {
      conditions: [
        {
          keyName: "id",
          keyValue: "={{ $json.action_id }}"
        }
      ]
    },
    columns: {
      ...(node.parameters.columns || {}),
      mappingMode: "defineBelow",
      value: {
        id: "={{ $json.action_id }}",
        action_id: "={{ $json.action_id }}",
        service_id: "={{ $json.service_id }}",
        container: "={{ $json.container }}",
        command: "={{ $json.command }}",
        reason: "={{ $json.reason }}",
        risk_level: "={{ $json.risk_level }}",
        status: "={{ $json.status }}",
        created_at: "={{ $json.created_at }}",
        detected_at: "={{ $json.detected_at }}",
        expires_at: "={{ $json.expires_at }}"
      },
      schema: [
        "id",
        "action_id",
        "service_id",
        "container",
        "command",
        "reason",
        "risk_level",
        "status",
        "created_at",
        "detected_at",
        "expires_at"
      ].map((id) => ({
        id,
        displayName: id,
        required: false,
        defaultMatch: false,
        display: true,
        type: "string",
        readOnly: false,
        removed: false
      })),
      attemptToConvertTypes: false,
      convertFieldsToString: false
    }
  };
}

function writeWorkflow(outputPath, workflow) {
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, `${JSON.stringify(workflow, null, 2)}\n`);
}

function buildMainDraft() {
  const sourcePath = resolveSourcePath(mainSourceCandidates, "main", true);
  const workflow = JSON.parse(fs.readFileSync(sourcePath, "utf8"));
  markDraft(
    workflow,
    sourcePath,
    "Draft main workflow with action-ID approval parsing and deterministic command policy validation."
  );

  const replaced = replaceCodeNodes(workflow, mainReplacements);
  assertReplacements(mainReplacements, replaced, "main");
  updateDiscordNormalization(workflow);
  updateMainWorkflowPersistence(workflow);
  writeWorkflow(mainOutputPath, workflow);

  console.log(`Wrote ${path.relative(root, mainOutputPath)}`);
  console.log(`Source workflow: ${path.relative(root, sourcePath)}`);
  console.log(
    `Updated nodes: ${[
      ...replaced,
      "Update Pending Approved",
      "Update Pending Execution Result",
      "Update Pending Denied"
    ].join(", ")}`
  );
}

function buildHealthDraft() {
  const sourcePath = resolveSourcePath(healthSourceCandidates, "health-check", false);
  if (!sourcePath) {
    console.log("Skipped health-check draft: teammate health-check workflow not found.");
    return;
  }

  const workflow = JSON.parse(fs.readFileSync(sourcePath, "utf8"));
  markDraft(
    workflow,
    sourcePath,
    "Draft health-check workflow that creates action-ID pending actions for Discord approvals."
  );

  const replaced = replaceCodeNodes(workflow, healthReplacements);
  assertReplacements(healthReplacements, replaced, "health-check");
  updateHealthCheckUpsert(workflow);
  writeWorkflow(healthOutputPath, workflow);

  console.log(`Wrote ${path.relative(root, healthOutputPath)}`);
  console.log(`Source workflow: ${path.relative(root, sourcePath)}`);
  console.log(`Updated nodes: ${[...replaced, "Upsert row(s)"].join(", ")}`);
}

function main() {
  buildMainDraft();
  buildHealthDraft();
}

main();
