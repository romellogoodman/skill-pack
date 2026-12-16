import { randomUUID } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { slugify } from '@fieldnote/utils';
import { notes, type NoteRecord } from '../store.ts';

async function readJson(request: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  for await (const chunk of request) chunks.push(chunk as Buffer);
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

function send(response: ServerResponse, status: number, body: unknown) {
  response.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body));
}

export async function handleNotes(request: IncomingMessage, response: ServerResponse, url: URL) {
  const id = url.pathname.split('/')[2];

  if (request.method === 'GET' && !id) {
    return send(response, 200, { notes: [...notes.values()] });
  }
  if (request.method === 'GET') {
    const note = notes.get(id);
    return note ? send(response, 200, note) : send(response, 404, { error: 'not found' });
  }
  if (request.method === 'POST') {
    const input = await readJson(request);
    const title = String(input.title ?? '').trim();
    if (!title) return send(response, 400, { error: 'title is required' });

    const note: NoteRecord = {
      id: randomUUID(),
      slug: slugify(title),
      title,
      body: String(input.body ?? ''),
      siteId: String(input.siteId ?? ''),
      status: 'draft',
      surveyedOn: String(input.surveyedOn ?? new Date().toISOString().slice(0, 10)),
      expensesPence: Number(input.expensesPence ?? 0),
    };
    notes.set(note.id, note);
    return send(response, 201, note);
  }
  return send(response, 405, { error: 'method not allowed' });
}
