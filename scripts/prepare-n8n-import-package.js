"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const outputDir = path.join(root, "artifacts/n8n-import");

const workflowFiles = [
  {
    label: "main",
    sourcePath: path.join(root, "workflows/autops-main.action-id-draft.json"),
    outputName: "AutOps Main - Action ID Draft.json"
  },
  {
    label: "health-check",
    sourcePath: path.join(root, "workflows/autops-health-check.action-id-draft.json"),
    outputName: "AutOps Health Check - Action ID Draft.json"
  }
];

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function sha256(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

function requiredColumns(workflows) {
  const columns = new Set();

  for (const workflow of workflows) {
    for (const node of workflow.nodes) {
      if (node.type !== "n8n-nodes-base.dataTable") {
        continue;
      }

      const value = node.parameters && node.parameters.columns && node.parameters.columns.value;
      for (const column of Object.keys(value || {})) {
        columns.add(column);
      }
    }
  }

  return [...columns].sort();
}

function summarizeWorkflow(entry) {
  const workflow = readJson(entry.sourcePath);

  return {
    label: entry.label,
    workflowName: workflow.name,
    active: workflow.active,
    source: workflow.meta && workflow.meta.autopsMigration && workflow.meta.autopsMigration.source,
    generatedBy: workflow.meta && workflow.meta.autopsMigration && workflow.meta.autopsMigration.generatedBy,
    generatedAt: workflow.meta && workflow.meta.autopsMigration && workflow.meta.autopsMigration.generatedAt,
    importFile: entry.outputName,
    sha256: sha256(entry.sourcePath)
  };
}

function copyWorkflow(entry) {
  const destination = path.join(outputDir, entry.outputName);
  fs.copyFileSync(entry.sourcePath, destination);
  return destination;
}

function main() {
  fs.rmSync(outputDir, { force: true, recursive: true });
  fs.mkdirSync(outputDir, { recursive: true });

  const workflows = workflowFiles.map((entry) => readJson(entry.sourcePath));
  const files = workflowFiles.map((entry) => {
    const copiedPath = copyWorkflow(entry);
    return {
      ...summarizeWorkflow(entry),
      packagePath: path.relative(root, copiedPath)
    };
  });

  const manifest = {
    packageType: "autops-n8n-action-id-draft-import",
    generatedAt: new Date().toISOString(),
    status: "inactive-review-only",
    warning: "Do not activate these workflows until the checklist and manual Discord tests pass.",
    requiredPendingActionsColumns: requiredColumns(workflows),
    files,
    preflightCommands: [
      "npm run build:n8n-draft",
      "npm run check:n8n-import",
      "npm run check:n8n-scope",
      "npm test"
    ],
    manualChecklist: "workflows/n8n-import-checklist.md"
  };

  const manifestPath = path.join(outputDir, "manifest.json");
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

  console.log(`Prepared ${path.relative(root, outputDir)}`);
  for (const file of files) {
    console.log(`- ${file.packagePath}`);
  }
  console.log(`- ${path.relative(root, manifestPath)}`);
}

main();
