"use strict";

const { ok, err } = require("./errors");

const RISKS = Object.freeze({
  READ_ONLY: "read_only",
  MEDIUM: "medium",
  HIGH: "high",
  BLOCKED: "blocked"
});

const DEFAULT_MAX_LOG_LINES = 500;

function normalizeCommand(command) {
  return String(command || "").replace(/^=+/, "").trim().replace(/\s+/g, " ");
}

function isSafeToken(value) {
  return /^[a-zA-Z0-9][a-zA-Z0-9_.:@/-]*$/.test(String(value || ""));
}

function hasShellControlOperator(command) {
  return /(\|\||&&|;|`|\$\(|\||>|<)/.test(command);
}

function firstMatch(command, patterns) {
  return patterns.find((pattern) => pattern.test(command)) || null;
}

function extractDockerTarget(command) {
  const match = command.match(/^docker (?:logs|inspect|restart|rm) ([a-zA-Z0-9][a-zA-Z0-9_.-]*)\b/);
  return match ? match[1] : null;
}

function isTargetAllowed(target, allowedTargets) {
  if (!target || !allowedTargets || allowedTargets.length === 0) {
    return true;
  }

  return allowedTargets.includes(target);
}

const BLOCKED_PATTERNS = [
  /\brm\s+-rf\b/,
  /\bmkfs\b/,
  /\bshutdown\b/,
  /\breboot\b/,
  /\buseradd\b/,
  /\bpasswd\b/,
  /\bvisudo\b/,
  /\bcurl\b.*\|\s*bash\b/,
  /\bwget\b.*\|\s*bash\b/,
  /\bdocker\s+exec\b/,
  /\bunknown-shell-script\b/
];

const READ_ONLY_PATTERNS = [
  /^docker ps(?:\s+.*)?$/,
  /^docker logs [a-zA-Z0-9][a-zA-Z0-9_.-]* --tail [0-9]{1,4}$/,
  /^docker inspect [a-zA-Z0-9][a-zA-Z0-9_.-]*$/,
  /^docker stats --no-stream$/,
  /^df -h$/,
  /^free -m$/,
  /^uptime$/,
  /^lsblk$/,
  /^mount$/,
  /^systemctl status [a-zA-Z0-9_.@-]+$/,
  /^curl -I https?:\/\/[^\s]+$/
];

const MEDIUM_PATTERNS = [
  /^docker start [a-zA-Z0-9][a-zA-Z0-9_.-]*$/,
  /^docker restart [a-zA-Z0-9][a-zA-Z0-9_.-]*$/,
  /^docker compose pull [a-zA-Z0-9_.-]+$/,
  /^docker compose up -d [a-zA-Z0-9_.-]+$/,
  /^git pull$/,
  /^systemctl restart [a-zA-Z0-9_.@-]+$/,
  /^certbot renew$/
];

const HIGH_PATTERNS = [
  /^docker rm [a-zA-Z0-9][a-zA-Z0-9_.-]*$/,
  /^docker system prune(?: -f)?$/,
  /^docker volume rm [a-zA-Z0-9][a-zA-Z0-9_.-]*$/,
  /^rm\b/,
  /^chmod\b/,
  /^chown\b/,
  /^iptables\b/,
  /^ufw\b/
];

function classifyShellCommand(command, options = {}) {
  const normalized = normalizeCommand(command);
  const allowedTargets = options.allowedTargets || options.allowedContainers || [];

  if (!normalized) {
    return err("COMMAND_EMPTY", "Command is empty.");
  }

  if (hasShellControlOperator(normalized)) {
    return err("COMMAND_BLOCKED", "Shell control operators are blocked by policy.", {
      risk: RISKS.BLOCKED,
      command: normalized
    });
  }

  if (firstMatch(normalized, BLOCKED_PATTERNS)) {
    return err("COMMAND_BLOCKED", "Command is blocked by policy.", {
      risk: RISKS.BLOCKED,
      command: normalized
    });
  }

  const dockerTarget = extractDockerTarget(normalized);
  if (dockerTarget && !isSafeToken(dockerTarget)) {
    return err("TARGET_INVALID", "Command target contains unsupported characters.", {
      command: normalized,
      target: dockerTarget
    });
  }

  if (dockerTarget && !isTargetAllowed(dockerTarget, allowedTargets)) {
    return err("TARGET_NOT_ALLOWED", "Command target is not in the allowlist.", {
      command: normalized,
      target: dockerTarget
    });
  }

  if (firstMatch(normalized, READ_ONLY_PATTERNS)) {
    return ok({
      command: normalized,
      target: dockerTarget,
      risk: RISKS.READ_ONLY,
      requiresApproval: false
    });
  }

  if (firstMatch(normalized, MEDIUM_PATTERNS)) {
    return ok({
      command: normalized,
      target: dockerTarget,
      risk: RISKS.MEDIUM,
      requiresApproval: true
    });
  }

  if (firstMatch(normalized, HIGH_PATTERNS)) {
    return ok({
      command: normalized,
      target: dockerTarget,
      risk: RISKS.HIGH,
      requiresApproval: true,
      requiresOwnerApproval: true
    });
  }

  return err("COMMAND_UNSUPPORTED", "Command is not in the AutOps policy allowlist.", {
    command: normalized
  });
}

function canApproveRisk(role, risk) {
  const normalizedRole = String(role || "viewer").toLowerCase();

  if (risk === RISKS.READ_ONLY) {
    return true;
  }

  if (risk === RISKS.MEDIUM) {
    return normalizedRole === "admin" || normalizedRole === "owner";
  }

  if (risk === RISKS.HIGH) {
    return normalizedRole === "owner";
  }

  return false;
}

function assertApprovalAllowed({ role, risk }) {
  if (canApproveRisk(role, risk)) {
    return ok({ role, risk });
  }

  return err("APPROVAL_FORBIDDEN", `Role '${role || "viewer"}' cannot approve ${risk} actions.`, {
    role: role || "viewer",
    risk
  });
}

function buildLogsCommand(container, lines = 20) {
  const parsedLines = Number.parseInt(lines, 10);
  const safeLines = Number.isFinite(parsedLines)
    ? Math.max(1, Math.min(parsedLines, DEFAULT_MAX_LOG_LINES))
    : 20;

  if (!isSafeToken(container) || String(container).includes("/")) {
    return err("TARGET_INVALID", "Container name is invalid.");
  }

  return ok({
    command: `docker logs ${container} --tail ${safeLines}`,
    lines: safeLines
  });
}

module.exports = {
  RISKS,
  classifyShellCommand,
  assertApprovalAllowed,
  canApproveRisk,
  buildLogsCommand,
  isSafeToken,
  normalizeCommand
};
