import { useEffect, useRef, useState } from 'react';

export default function SignupForm({ trip, onSignedUp }) {
  const [name, setName] = useState('');
  const [partySize, setPartySize] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const partySizeRef = useRef(partySize);
  useEffect(() => {
    partySizeRef.current = partySize;
  }, [partySize]);

  useEffect(() => {
    if (!submitted) return;

    fetch(`/api/trips/${trip.id}/signups`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, partySize: partySizeRef.current }),
    })
      .then((response) => {
        if (!response.ok) throw new Error('Sign-up failed');
        return response.json();
      })
      .then((signup) => {
        onSignedUp(signup);
        setName('');
        setPartySize(1);
      })
      .catch((err) => setError(err.message))
      .finally(() => setSubmitted(false));
  }, [submitted]);

  function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setSubmitted(true);
  }

  return (
    <form className="signup" onSubmit={handleSubmit}>
      <h2>Sign up for {trip.title}</h2>
      <label>
        Your name
        <input value={name} onChange={(event) => setName(event.target.value)} required />
      </label>
      <label>
        Party size
        <input
          type="number"
          min="1"
          max={trip.placesLeft}
          value={partySize}
          onChange={(event) => setPartySize(Number(event.target.value))}
        />
      </label>
      <button type="submit" disabled={submitted}>
        {submitted ? 'Sending…' : 'Sign up'}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
