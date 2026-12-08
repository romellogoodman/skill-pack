import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { SeatMap } from './components/SeatMap';
import { demoLayout } from './lib/layout';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SeatMap layout={demoLayout} />
  </StrictMode>,
);
