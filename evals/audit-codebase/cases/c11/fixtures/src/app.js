import { createServer } from 'node:http';
import { sendJson } from './lib/respond.js';

const routes = [
  { method: 'GET', pattern: /^\/health$/, handler: 'health' },
  { method: 'GET', pattern: /^\/parcels$/, handler: 'parcels' },
  { method: 'POST', pattern: /^\/parcels$/, handler: 'parcels' },
  { method: 'POST', pattern: /^\/parcels\/([\w-]+)\/collect$/, handler: 'collect' },
  { method: 'GET', pattern: /^\/export\.csv$/, handler: 'export' },
];

async function readBody(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  const text = Buffer.concat(chunks).toString('utf8');
  return text ? JSON.parse(text) : {};
}

export function createApp() {
  return createServer(async (request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');

    for (const route of routes) {
      const match = request.method === route.method && pathname.match(route.pattern);
      if (!match) continue;

      try {
        const module = await import(`./handlers/${route.handler}.js`);
        const body = request.method === 'POST' ? await readBody(request) : {};
        await module.default({ request, response, params: match.slice(1), body });
      } catch (error) {
        sendJson(response, error.status ?? 500, { error: error.message });
      }
      return;
    }

    sendJson(response, 404, { error: 'not found' });
  });
}
