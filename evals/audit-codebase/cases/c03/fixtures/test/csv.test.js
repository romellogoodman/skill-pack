import assert from 'node:assert/strict';
import { test } from 'node:test';
import { serialize } from '../src/exporters/csv.js';

test('quotes cells that contain commas or quotes', () => {
  const out = serialize({
    feeds: [{ name: 'Harbour', items: [{ title: 'Pier, north "A"', link: 'https://example.org/a', published: '' }] }],
  });
  assert.equal(out, 'feed,title,link,published\nHarbour,"Pier, north ""A""",https://example.org/a,\n');
});
