const input = $input.first().json;
const chatInput = String(input.chatInput || '').trim();
const parts = chatInput.split(/\s+/).filter(Boolean);
const commandToken = (parts[0] || '').toLowerCase();
const command = commandToken.startsWith('!') ? commandToken.slice(1) : '';

function actionId(value) {
  return String(value || '').trim().toUpperCase();
}

function isActionId(value) {
  return /^ACT-[A-Z0-9][A-Z0-9-]*$/.test(actionId(value));
}

function isSafeToken(value) {
  return /^[a-zA-Z0-9][a-zA-Z0-9_.:@-]*$/.test(String(value || ''));
}

if (!command) {
  return [{ json: { ...input, route: 'ai' } }];
}

if (command === 'approve' || command === 'deny') {
  const id = actionId(parts[1] || input.action_id || input.actionId);
  if (!isActionId(id)) {
    return [{
      json: {
        ...input,
        route: 'reply',
        error_code: 'ACTION_ID_REQUIRED',
        reply: `Action ID required. Example: !${command} ACT-1001`
      }
    }];
  }

  return [{
    json: {
      ...input,
      route: command,
      action_id: id
    }
  }];
}

if (command === 'logs') {
  const container = parts[1] || input.target || input.container;
  const requestedLines = Number.parseInt(parts[2] || input.lines || '20', 10);
  const lines = Number.isFinite(requestedLines) ? Math.max(1, Math.min(requestedLines, 500)) : 20;

  if (!container || !isSafeToken(container)) {
    return [{
      json: {
        ...input,
        route: 'reply',
        error_code: 'TARGET_REQUIRED',
        reply: 'Container name required. Example: !logs website 100'
      }
    }];
  }

  return [{
    json: {
      ...input,
      route: 'logs',
      container,
      target: container,
      lines,
      command: `docker logs ${container} --tail ${lines}`
    }
  }];
}

return [{ json: { ...input, route: 'ai' } }];

