const routerData = $('Command Router').first().json;
const route = routerData.route;

function clean(value) {
  return String(value || '').replace(/^=+/, '').trim();
}

function actionId(value) {
  return clean(value).toUpperCase();
}

function isActionId(value) {
  return /^ACT-[A-Z0-9][A-Z0-9-]*$/.test(actionId(value));
}

function normalizeCommand(command) {
  return clean(command).replace(/\s+/g, ' ');
}

function hasShellControlOperator(command) {
  return /(\|\||&&|;|`|\$\(|\||>|<)/.test(command);
}

function classifyCommand(command) {
  const normalized = normalizeCommand(command);

  if (!normalized) {
    return { ok: false, code: 'COMMAND_EMPTY', message: 'Command is empty.' };
  }

  if (hasShellControlOperator(normalized)) {
    return { ok: false, code: 'COMMAND_BLOCKED', message: 'Shell control operators are blocked by policy.' };
  }

  const blocked = [
    /\brm\s+-rf\b/,
    /\bmkfs\b/,
    /\bshutdown\b/,
    /\breboot\b/,
    /\buseradd\b/,
    /\bpasswd\b/,
    /\bvisudo\b/,
    /\bcurl\b.*\|\s*bash\b/,
    /\bwget\b.*\|\s*bash\b/,
    /\bdocker\s+exec\b/
  ];

  if (blocked.some(pattern => pattern.test(normalized))) {
    return { ok: false, code: 'COMMAND_BLOCKED', message: 'Command is blocked by policy.' };
  }

  const readOnly = [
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

  const medium = [
    /^docker start [a-zA-Z0-9][a-zA-Z0-9_.-]*$/,
    /^docker restart [a-zA-Z0-9][a-zA-Z0-9_.-]*$/,
    /^docker compose pull [a-zA-Z0-9_.-]+$/,
    /^docker compose up -d [a-zA-Z0-9_.-]+$/,
    /^git pull$/,
    /^systemctl restart [a-zA-Z0-9_.@-]+$/,
    /^certbot renew$/
  ];

  const high = [
    /^docker rm [a-zA-Z0-9][a-zA-Z0-9_.-]*$/,
    /^docker system prune(?: -f)?$/,
    /^docker volume rm [a-zA-Z0-9][a-zA-Z0-9_.-]*$/,
    /^rm\b/,
    /^chmod\b/,
    /^chown\b/,
    /^iptables\b/,
    /^ufw\b/
  ];

  if (readOnly.some(pattern => pattern.test(normalized))) {
    return { ok: true, command: normalized, risk: 'read_only', requiresApproval: false };
  }

  if (medium.some(pattern => pattern.test(normalized))) {
    return { ok: true, command: normalized, risk: 'medium', requiresApproval: true };
  }

  if (high.some(pattern => pattern.test(normalized))) {
    return { ok: true, command: normalized, risk: 'high', requiresApproval: true, requiresOwnerApproval: true };
  }

  return { ok: false, code: 'COMMAND_UNSUPPORTED', message: 'Command is not in the AutOps policy allowlist.' };
}

function canApprove(role, risk) {
  const normalizedRole = String(role || '').toLowerCase();
  if (risk === 'read_only') return true;
  if (risk === 'medium') return normalizedRole === 'admin' || normalizedRole === 'owner';
  if (risk === 'high') return normalizedRole === 'owner';
  return false;
}

if (route === 'ai' || route === 'reply') {
  return [{ json: routerData }];
}

if (route === 'logs') {
  const policy = classifyCommand(routerData.command);
  if (!policy.ok) {
    return [{
      json: {
        ...routerData,
        route: 'reply',
        error_code: policy.code,
        reply: `Command blocked: ${policy.message}`
      }
    }];
  }

  return [{ json: { ...routerData, ...policy, route: 'logs' } }];
}

const requestedActionId = actionId(routerData.action_id);
if (!isActionId(requestedActionId)) {
  return [{
    json: {
      ...routerData,
      route: 'reply',
      error_code: 'ACTION_ID_REQUIRED',
      reply: 'Action ID required. Example: !approve ACT-1001'
    }
  }];
}

const rows = $input.all();
const match = rows.find(row => {
  const rowId = actionId(row.json.id || row.json.action_id || row.json.actionId);
  return rowId === requestedActionId;
});

if (!match) {
  return [{
    json: {
      ...routerData,
      route: 'reply',
      error_code: 'ACTION_NOT_FOUND',
      reply: `No pending action found for ${requestedActionId}.`
    }
  }];
}

const pending = match.json;
const status = clean(pending.status || 'pending').toLowerCase();
if (status !== 'pending') {
  return [{
    json: {
      ...routerData,
      route: 'reply',
      action_id: requestedActionId,
      error_code: 'ACTION_NOT_PENDING',
      reply: `${requestedActionId} is not pending. Current status: ${status}.`
    }
  }];
}

if (pending.expires_at || pending.expiresAt) {
  const expiresAt = new Date(clean(pending.expires_at || pending.expiresAt));
  if (Number.isFinite(expiresAt.getTime()) && expiresAt.getTime() <= Date.now()) {
    return [{
      json: {
        ...routerData,
        route: 'reply',
        action_id: requestedActionId,
        error_code: 'ACTION_EXPIRED',
        reply: `${requestedActionId} has expired. Request a fresh diagnosis/action.`
      }
    }];
  }
}

const command = normalizeCommand(pending.command);
const policy = classifyCommand(command);
if (!policy.ok) {
  return [{
    json: {
      ...routerData,
      route: 'reply',
      action_id: requestedActionId,
      error_code: policy.code,
      reply: `Command blocked for ${requestedActionId}: ${policy.message}`
    }
  }];
}

if (route === 'deny') {
  return [{
    json: {
      ...routerData,
      route: 'deny',
      action_id: requestedActionId,
      pending_action: pending,
      status_update: 'denied',
      audit_event: {
        event_type: 'action_denied',
        action_id: requestedActionId,
        actor: routerData.user_id || 'unknown',
        source: routerData.source || 'discord',
        command,
        result: 'denied'
      },
      reply: `${requestedActionId} denied. No action taken.`
    }
  }];
}

const role = routerData.user_role || routerData.userRole;
if (!role) {
  return [{
    json: {
      ...routerData,
      route: 'reply',
      action_id: requestedActionId,
      error_code: 'USER_ROLE_REQUIRED',
      reply: `Cannot approve ${requestedActionId}: user role is missing from normalized input.`
    }
  }];
}

if (!canApprove(role, policy.risk)) {
  return [{
    json: {
      ...routerData,
      route: 'reply',
      action_id: requestedActionId,
      error_code: 'APPROVAL_FORBIDDEN',
      reply: `Role ${role} cannot approve ${policy.risk} actions.`
    }
  }];
}

return [{
  json: {
    ...routerData,
    route: 'approve',
    action_id: requestedActionId,
    pending_action: pending,
    command,
    container: pending.container || pending.container_name || policy.target || null,
    risk: policy.risk,
    status_update: 'approved',
    audit_event: {
      event_type: 'action_approved',
      action_id: requestedActionId,
      actor: routerData.user_id || 'unknown',
      source: routerData.source || 'discord',
      command,
      result: 'approved'
    }
  }
}];
