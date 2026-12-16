import type { IncomingMessage, ServerResponse } from 'node:http';
import fetch from 'node-fetch';
import { notes } from '../store.ts';

const ARCHIVE_URL = process.env.ARCHIVE_URL ?? 'https://archive.county.example/ingest';

export async function handleExport(request: IncomingMessage, response: ServerResponse, _url: URL) {
  if (request.method !== 'POST') {
    response.writeHead(405, { 'content-type': 'application/json' }).end('{"error":"method not allowed"}');
    return;
  }

  const submitted = [...notes.values()].filter((note) => note.status === 'submitted');
  const upstream = await fetch(ARCHIVE_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ notes: submitted }),
  });

  response
    .writeHead(upstream.ok ? 202 : 502, { 'content-type': 'application/json' })
    .end(JSON.stringify({ exported: upstream.ok ? submitted.length : 0 }));
}
