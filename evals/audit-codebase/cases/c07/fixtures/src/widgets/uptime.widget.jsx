import StatusDot from '../components/StatusDot.jsx';
import { formatUptime } from '../lib/format.js';
import { usePolling } from './usePolling.js';

export default function UptimeWidget({ refreshSeconds }) {
  const data = usePolling('/api/services', refreshSeconds);
  if (!data) return <p>Waiting for the first check…</p>;

  return (
    <ul className="plain-list">
      {data.services.map((service) => (
        <li key={service.id}>
          <StatusDot status={service.status} /> {service.name}
          <span className="muted"> · up {formatUptime(service.uptimeSeconds)}</span>
        </li>
      ))}
    </ul>
  );
}
