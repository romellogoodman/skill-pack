import clsx from 'clsx';
import { usePolling } from './usePolling.js';

const WARN_AT = 25;

export default function QueueWidget({ refreshSeconds }) {
  const data = usePolling('/api/queue', refreshSeconds);
  if (!data) return <p>Waiting for the first check…</p>;

  return (
    <div>
      <p className={clsx('big', data.waiting >= WARN_AT && 'big--warn')}>{data.waiting}</p>
      <p>tickets waiting · oldest {data.oldestMinutes} min</p>
    </div>
  );
}
