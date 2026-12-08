# seatmap

Seat picker for the theatre box office: staff click seats on an auditorium
plan to hold them for phone bookings.

## Stack

React 18, TypeScript, Vite. Tests are Vitest with jsdom.

## Map

- `src/main.tsx` - entry point
- `src/components/` - `SeatMap` (state owner) and `SeatButton`
- `src/lib/layout.ts` - seat and layout types, demo data
- `src/lib/selection.ts` - hold/release rules; pure functions, tested

Seat rules (for example "sold seats never change") belong in `src/lib/`, not
in components.

## Verify

- `npm test`
- `npm run typecheck`
