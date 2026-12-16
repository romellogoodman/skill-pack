'use client';

import { useEffect } from 'react';

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About · Larder';
  }, []);

  return (
    <main>
      <h1>About the co-op</h1>
      <p>
        Larder is owned by its 412 members. We buy direct from eleven farms and two mills, add
        a flat fifteen per cent to cover the unit and the van, and publish the accounts every
        quarter.
      </p>
      <h2>Collection</h2>
      <p>Saturdays, 9 to 12, Unit 4, Tannery Yard. Bring your own bags and jars.</p>
      <h2>Joining</h2>
      <p>Membership is £12 a year. Ask at the collection desk or email hello@larder.example.</p>
    </main>
  );
}
