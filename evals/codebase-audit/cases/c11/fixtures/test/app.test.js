import assert from 'node:assert/strict';
import { after, before, beforeEach, test } from 'node:test';
import { createApp } from '../src/app.js';
import { clearParcels } from '../src/lib/store.js';

let server;
let base;

before(async () => {
  server = createApp();
  await new Promise((resolve) => server.listen(0, resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

beforeEach(() => clearParcels());

function post(path, body) {
  return fetch(`${base}${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  });
}

test('GET /health', async () => {
  const response = await fetch(`${base}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
});

test('POST /parcels logs a parcel and GET /parcels lists it', async () => {
  const created = await post('/parcels', { recipient: 'Asha Verma', bay: 'b' });
  assert.equal(created.status, 201);
  const parcel = await created.json();
  assert.match(parcel.id, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  assert.equal(parcel.bay, 'B');
  assert.equal(parcel.collectedAt, null);

  const listed = await (await fetch(`${base}/parcels`)).json();
  assert.equal(listed.parcels.length, 1);
  assert.deepEqual(Object.keys(listed.parcels[0]).sort(), ['arrivedAt', 'bay', 'collectedAt', 'id', 'recipient']);
});

test('POST /parcels rejects a missing recipient and an unknown bay', async () => {
  assert.equal((await post('/parcels', { bay: 'A' })).status, 400);
  assert.equal((await post('/parcels', { recipient: 'Tom Okafor', bay: 'Z' })).status, 400);
});

test('POST /parcels/:id/collect marks the parcel collected', async () => {
  const parcel = await (await post('/parcels', { recipient: 'Li Wei', bay: 'A' })).json();
  const collected = await post(`/parcels/${parcel.id}/collect`);
  assert.equal(collected.status, 200);
  assert.notEqual((await collected.json()).collectedAt, null);
  assert.equal((await post('/parcels/nope/collect')).status, 404);
});

test('GET /export.csv returns the list as CSV', async () => {
  await post('/parcels', { recipient: 'Santos, Maria', bay: 'C' });
  const response = await fetch(`${base}/export.csv`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/csv/);
  const lines = (await response.text()).trim().split('\n');
  assert.equal(lines[0], 'id,recipient,bay,arrived,collected');
  assert.match(lines[1], /"Santos, Maria",C,/);
});

test('unknown routes answer 404', async () => {
  assert.equal((await fetch(`${base}/nothing`)).status, 404);
});
