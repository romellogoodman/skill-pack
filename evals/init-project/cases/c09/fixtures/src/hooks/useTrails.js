import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_TRAILS_API_URL || "http://localhost:8787";

export function formatDistance(km) {
  return km < 10 ? `${km.toFixed(1)} km` : `${Math.round(km)} km`;
}

export function useTrails() {
  const [state, setState] = useState({ trails: [], loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_URL}/trails`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((trails) => !cancelled && setState({ trails, loading: false, error: null }))
      .catch((error) => !cancelled && setState({ trails: [], loading: false, error }));
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
