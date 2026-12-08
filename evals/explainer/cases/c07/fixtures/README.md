# fieldnotes

Offline-first notes for survey crews. Notes are written on a tablet in the
field, usually with no signal, and sync when the tablet next sees a network.

```
npm install
npm run dev
```

## Layout

- `src/App.jsx` — the note list and editor
- `src/sync/queue.js` — the outbound sync queue
- `src/sync/api.js` — the three calls we make to the notes API

## Deploy

`npm run build`, then upload `dist/` to the `fieldnotes-app` bucket. Staging
is the same bucket with a `staging/` prefix.
