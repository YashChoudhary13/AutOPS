const parseData = $('Parse Container Status').first().json;
const failed = parseData.failed_containers || [];
const healthy = parseData.healthy_containers || [];
const total = parseData.total || 0;
const checkedAt = parseData.checked_at;
const ts = Math.floor(new Date(checkedAt).getTime() / 1000);

const failedFields = failed.map(container => ({
  name: `Container: ${container.name}`,
  value: [
    `Status: ${container.status}`,
    `Action ID: ${container.action_id}`,
    `Proposed fix: ${container.command}`,
    `Approve: !approve ${container.action_id}`,
    `Deny: !deny ${container.action_id}`,
    `Logs: !logs ${container.name}`
  ].join('\n'),
  inline: false
}));

const healthyNames = healthy.map(container => `\`${container.name}\``).join(', ') || 'None';

return [{
  json: {
    embeds: [{
      title: 'AutOps Container Alert',
      description: `${failed.length} of ${total} monitored containers are not running.\n\nUse action IDs for approvals. Container-name approvals are no longer accepted.`,
      color: 15158332,
      fields: [
        ...failedFields,
        {
          name: 'Healthy Containers',
          value: healthyNames,
          inline: false
        },
        {
          name: 'Detected At',
          value: `<t:${ts}:F>`,
          inline: false
        }
      ],
      footer: {
        text: 'AutOps Monitoring'
      }
    }]
  }
}];

