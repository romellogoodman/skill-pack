const WIDTH = 480;
const HEIGHT = 160;

export default function ElevationChart({ trail }) {
  const points = trail.profile;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const span = max - min || 1;
  const step = WIDTH / (points.length - 1);
  const path = points
    .map((elevation, i) => {
      const x = (i * step).toFixed(1);
      const y = (HEIGHT - ((elevation - min) / span) * HEIGHT).toFixed(1);
      return `${i === 0 ? "M" : "L"}${x},${y}`;
    })
    .join(" ");

  return (
    <figure className="elevation-chart">
      <svg
        className="elevation-chart__plot"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`Elevation profile of ${trail.name}`}
      >
        <path className="elevation-chart__line" d={path} />
      </svg>
      <figcaption className="elevation-chart__caption">
        {min} m to {max} m
      </figcaption>
    </figure>
  );
}
