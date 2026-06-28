const approved = $('Validate Pending').first().json;
const actionId = approved.action_id || 'unknown action';
const container = approved.container || approved.pending_action?.container || approved.pending_action?.service_id || 'target';
const stdout = $input.first().json.stdout || '';
const stderr = $input.first().json.stderr || '';
const output = (stdout + stderr).trim();
const success = !stderr;

return [{
  json: {
    channel_id: $('Edit Fields').first().json.channel_id,
    action_id: actionId,
    container,
    status_update: success ? 'executed' : 'failed',
    audit_event: {
      ...(approved.audit_event || {}),
      event_type: success ? 'action_executed' : 'action_failed',
      action_id: actionId,
      command: approved.command,
      result: success ? 'executed' : 'failed'
    },
    reply: success
      ? `${actionId} executed for ${container}. Verification should run next.`
      : `${actionId} failed for ${container}.\n\`\`\`\n${output.slice(0, 1800)}\n\`\`\``
  }
}];

