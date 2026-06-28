const routed = $('Validate Pending').first().json;
const container = routed.container || $('Command Router').first().json.container;
const lines = routed.lines || $('Command Router').first().json.lines || 20;
const channelId = $('Edit Fields').first().json.channel_id;

const item = $input.first().json;
const stdout = item.stdout || '';
const stderr = item.stderr || '';
const logs = (stdout + stderr).trim() || 'No log output returned.';

return [{
  json: {
    channel_id: channelId,
    container,
    lines,
    reply: `Last ${lines} lines from ${container}:\n\`\`\`\n${logs.slice(0, 1800)}\n\`\`\``
  }
}];

