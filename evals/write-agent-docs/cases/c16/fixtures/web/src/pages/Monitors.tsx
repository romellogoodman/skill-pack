import { useEffect, useState } from "react";
import { listMonitors } from "../api/client";
import type { Monitor } from "../api/types";

export function Monitors() {
  const [monitors, setMonitors] = useState<Monitor[]>([]);

  useEffect(() => {
    listMonitors().then(setMonitors);
  }, []);

  return (
    <ul>
      {monitors.map((m) => (
        <li key={m.ID}>
          {m.Name} <small>{m.Kind}</small>
        </li>
      ))}
    </ul>
  );
}
