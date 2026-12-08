import { formatDistance } from "../hooks/useTrails.js";

export default function TrailList({ trails, selectedId, onSelect }) {
  return (
    <ul className="trail-list">
      {trails.map((trail) => (
        <li key={trail.id}>
          <button
            className={`trail-list__item ${
              trail.id === selectedId ? "trail-list__item--selected" : ""
            }`}
            onClick={() => onSelect(trail.id)}
          >
            <span className="trail-list__name">{trail.name}</span>
            <span className="trail-list__meta">
              {formatDistance(trail.distanceKm)} · {trail.gainM} m gain
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
