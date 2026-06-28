"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

const checks = [
  {
    label: "main",
    draftPath: path.join(root, "workflows/autops-main.action-id-draft.json"),
    expectedAddedNodes: [
      "Update Pending Approved",
      "Update Pending Execution Result",
      "Update Pending Denied"
    ],
    expectedChangedNodes: [
      "Command Router",
      "Edit Fields",
      "Validate Pending",
      "Build Approve Reply",
      "Build Logs Reply",
      "Switch",
      "Call 'SSH_n8n_Server'",
      "Route 1 (approve)",
      "Route 2 (logs)",
      "Route 3 (reply)"
    ],
    expectedChangedConnections: ["Switch", "Build Approve Reply"],
    expectedAddedConnections: [
      "Update Pending Approved",
      "Update Pending Execution Result",
      "Update Pending Denied"
    ]
  },
  {
    label: "health-check",
    draftPath: path.join(root, "workflows/autops-health-check.action-id-draft.json"),
    expectedAddedNodes: [],
    expectedChangedNodes: [
      "Parse Container Status",
      "Build Discord Embed",
      "Upsert row(s)"
    ],
    expectedChangedConnections: [],
    expectedAddedConnections: []
  }
];

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function nodeMap(workflow) {
  return new Map(workflow.nodes.map((node) => [node.name, node]));
}

function sameJson(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function sorted(values) {
  return [...values].sort();
}

function difference(left, right) {
  const rightSet = new Set(right);
  return sorted(left.filter((value) => !rightSet.has(value)));
}

function sourcePathFor(draft) {
  assert(draft.meta && draft.meta.autopsMigration, "Draft is missing autopsMigration metadata.");
  const relativeSource = draft.meta.autopsMigration.source;
  const sourcePath = path.join(root, relativeSource);
  assert(fs.existsSync(sourcePath), `Migration source does not exist: ${relativeSource}`);
  return sourcePath;
}

function compareNodes(source, draft, config) {
  const sourceNodes = nodeMap(source);
  const draftNodes = nodeMap(draft);
  const sourceNames = [...sourceNodes.keys()];
  const draftNames = [...draftNodes.keys()];
  const missingNodes = difference(sourceNames, draftNames);
  const addedNodes = difference(draftNames, sourceNames);

  assert(missingNodes.length === 0, `${config.label}: source nodes missing from draft: ${missingNodes.join(", ")}`);
  assert(
    sameJson(addedNodes, sorted(config.expectedAddedNodes)),
    `${config.label}: unexpected added nodes. Expected ${config.expectedAddedNodes.join(", ") || "none"}, got ${addedNodes.join(", ") || "none"}`
  );

  const changedNodes = sourceNames.filter((name) => {
    return !sameJson(sourceNodes.get(name), draftNodes.get(name));
  });
  const unexpectedChangedNodes = difference(changedNodes, config.expectedChangedNodes);
  const missingExpectedChanges = difference(config.expectedChangedNodes, changedNodes);

  assert(
    unexpectedChangedNodes.length === 0,
    `${config.label}: unexpected changed nodes: ${unexpectedChangedNodes.join(", ")}`
  );
  assert(
    missingExpectedChanges.length === 0,
    `${config.label}: expected node changes did not occur: ${missingExpectedChanges.join(", ")}`
  );

  return { addedNodes, changedNodes: sorted(changedNodes) };
}

function compareConnections(source, draft, config) {
  const sourceConnections = source.connections || {};
  const draftConnections = draft.connections || {};
  const sourceKeys = Object.keys(sourceConnections);
  const draftKeys = Object.keys(draftConnections);
  const removedConnections = difference(sourceKeys, draftKeys);
  const addedConnections = difference(draftKeys, sourceKeys);

  assert(
    removedConnections.length === 0,
    `${config.label}: source connection keys missing from draft: ${removedConnections.join(", ")}`
  );
  assert(
    sameJson(addedConnections, sorted(config.expectedAddedConnections)),
    `${config.label}: unexpected added connection keys. Expected ${config.expectedAddedConnections.join(", ") || "none"}, got ${addedConnections.join(", ") || "none"}`
  );

  const changedConnections = sourceKeys.filter((key) => {
    return !sameJson(sourceConnections[key], draftConnections[key]);
  });
  const unexpectedChangedConnections = difference(changedConnections, config.expectedChangedConnections);
  const missingExpectedChanges = difference(config.expectedChangedConnections, changedConnections);

  assert(
    unexpectedChangedConnections.length === 0,
    `${config.label}: unexpected changed connection keys: ${unexpectedChangedConnections.join(", ")}`
  );
  assert(
    missingExpectedChanges.length === 0,
    `${config.label}: expected connection changes did not occur: ${missingExpectedChanges.join(", ")}`
  );

  return { addedConnections, changedConnections: sorted(changedConnections) };
}

function validateDraft(config) {
  const draft = readJson(config.draftPath);
  assert(draft.active === false, `${config.label}: draft must remain inactive.`);
  const sourcePath = sourcePathFor(draft);
  const source = readJson(sourcePath);
  const nodeChanges = compareNodes(source, draft, config);
  const connectionChanges = compareConnections(source, draft, config);

  return {
    label: config.label,
    source: path.relative(root, sourcePath),
    addedNodes: nodeChanges.addedNodes,
    changedNodes: nodeChanges.changedNodes,
    addedConnections: connectionChanges.addedConnections,
    changedConnections: connectionChanges.changedConnections
  };
}

function main() {
  const results = checks.map(validateDraft);

  console.log("n8n migration scope: PASS");
  for (const result of results) {
    console.log(`${result.label} source: ${result.source}`);
    console.log(`  changed nodes: ${result.changedNodes.join(", ") || "none"}`);
    console.log(`  added nodes: ${result.addedNodes.join(", ") || "none"}`);
    console.log(`  changed connections: ${result.changedConnections.join(", ") || "none"}`);
    console.log(`  added connections: ${result.addedConnections.join(", ") || "none"}`);
  }
}

main();
