import { useEffect, useState } from 'react';

export function usePolling(url, seconds) {
  const [data, setData] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function tick() {
      try {
        const response = await fetch(url);
        if (response.ok && !cancelled) setData(await response.json());
      } catch {
        // keep the last good value on a failed poll
      }
    }

    tick();
    const id = setInterval(tick, seconds * 1000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [url, seconds]);

  return data;
}
