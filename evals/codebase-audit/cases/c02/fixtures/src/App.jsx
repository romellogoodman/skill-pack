import { useCallback, useMemo, useState } from 'react';
import OnlineBadge from './components/OnlineBadge.jsx';
import SignupForm from './components/SignupForm.jsx';
import TripList from './components/TripList.jsx';
import { useTrips } from './hooks/useTrips.js';

export default function App() {
  const { trips, status } = useTrips();
  const [selectedId, setSelectedId] = useState(null);
  const [lastSignup, setLastSignup] = useState(null);

  const tripCount = useMemo(() => trips.length, [trips]);

  const handleSelect = useCallback((id) => {
    setSelectedId(id);
    setLastSignup(null);
  }, []);

  const selectedTrip = trips.find((trip) => trip.id === selectedId);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Ridgeway Walking Club</h1>
        <span>{tripCount} walks this season</span>
      </header>
      <OnlineBadge />

      {status === 'loading' && <p>Loading walks…</p>}
      {status === 'error' && <p className="error">Could not load the walks. Refresh to try again.</p>}
      {status === 'ready' && (
        <TripList trips={trips} selectedId={selectedId} onSelect={handleSelect} />
      )}

      {selectedTrip && !lastSignup && (
        <SignupForm trip={selectedTrip} onSignedUp={setLastSignup} />
      )}
      {lastSignup && (
        <p>
          You are on the list for {selectedTrip.title}, party of {lastSignup.partySize}.
        </p>
      )}
    </div>
  );
}
