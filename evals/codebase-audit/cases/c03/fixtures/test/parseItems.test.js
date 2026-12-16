import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseItems } from '../src/parseItems.js';

test('reads RSS items', () => {
  const xml = `<rss><channel>
    <item><title>Pier closed</title><link>https://example.org/a</link><pubDate>Mon, 02 Nov 2026 09:00:00 GMT</pubDate></item>
    <item><title><![CDATA[Dredging & buoys]]></title><link>https://example.org/b</link></item>
  </channel></rss>`;
  const items = parseItems(xml);
  assert.equal(items.length, 2);
  assert.equal(items[0].title, 'Pier closed');
  assert.equal(items[1].title, 'Dredging & buoys');
});

test('reads Atom entries', () => {
  const xml = `<feed><entry><title>Gale warning</title><link href="https://example.org/c"/><updated>2026-11-02T09:00:00Z</updated></entry></feed>`;
  const [item] = parseItems(xml);
  assert.equal(item.link, 'https://example.org/c');
  assert.equal(item.published, '2026-11-02T09:00:00Z');
});
