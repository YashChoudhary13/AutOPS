const raw = $input.first().json.stdout || '';
const lines = raw.trim().split('\n').filter(line => line.trim() !== '');
const dataLines = lines.slice(1);

const IGNORE = ['n8n-certbot-1'];

function safeIdPart(value) {
  return String(value || 'unknown')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'UNKNOWN';
}

const now = new Date();
const expiresAt = new Date(now.getTime() + 15 * 60 * 1000);

const containers = dataLines.map(line => {
  const parts = line.trim().split(/\s{2,}/);
  const name = parts[parts.length - 1] || 'unknown';
  const status = parts[4] || 'unknown';
  const image = parts[1] || 'unknown';
  return { name, status, image };
});

const failed = containers
  .filter(container => !container.status.toLowerCase().startsWith('up') && !IGNORE.includes(container.name))
  .map(container => {
    const actionId = `ACT-${safeIdPart(container.name)}-START`;
    return {
      ...container,
      id: actionId,
      action_id: actionId,
      service_id: container.name,
      container: container.name,
      command: `docker start ${container.name}`,
      reason: `Container ${container.name} is not running. Current status: ${container.status}.`,
      risk_level: 'medium',
      status: 'pending',
      created_at: now.toISOString(),
      detected_at: now.toISOString(),
      expires_at: expiresAt.toISOString()
    };
  });

const healthy = containers.filter(container => container.status.toLowerCase().startsWith('up'));

return [{
  json: {
    all_containers: containers,
    failed_containers: failed,
    healthy_containers: healthy,
    has_failures: failed.length > 0,
    total: containers.length,
    failed_count: failed.length,
    healthy_count: healthy.length,
    checked_at: now.toISOString()
  }
}];

