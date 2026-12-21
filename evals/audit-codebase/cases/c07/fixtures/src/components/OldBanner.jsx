import { useState } from 'react';

export default function OldBanner({ message }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="promo-ribbon">
      <span>{message}</span>
      <button type="button" className="promo-ribbon-close" onClick={() => setDismissed(true)}>
        Dismiss
      </button>
    </div>
  );
}
