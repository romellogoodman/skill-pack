import { useEffect, useState } from 'react';
import { formatDate, formatDistance } from '../lib/format.js';

const GRADES = ['any', 'easy', 'moderate', 'strenuous'];

export default function TripList({ trips, selectedId, onSelect }) {
  const [query, setQuery] = useState('');
  const [grade, setGrade] = useState('any');
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const needle = query.trim().toLowerCase();
    setFiltered(
      trips.filter((trip) => {
        const matchesQuery = trip.title.toLowerCase().includes(needle);
        const matchesGrade = grade === 'any' || trip.grade === grade;
        return matchesQuery && matchesGrade;
      }),
    );
  }, [trips, query, grade]);

  return (
    <section>
      <div className="filters">
        <label>
          Search{' '}
          <input value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <label>
          Grade{' '}
          <select value={grade} onChange={(event) => setGrade(event.target.value)}>
            {GRADES.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <p>No walks match.</p>
      ) : (
        <ul>
          {filtered.map((trip) => (
            <li key={trip.id} className="trip">
              <div>
                <strong>{trip.title}</strong>
                <div className="trip-meta">
                  {formatDate(trip.date)} · {formatDistance(trip.distanceKm)} · {trip.grade}
                </div>
              </div>
              <button
                type="button"
                aria-pressed={trip.id === selectedId}
                onClick={() => onSelect(trip.id)}
              >
                {trip.id === selectedId ? 'Selected' : 'Choose'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
