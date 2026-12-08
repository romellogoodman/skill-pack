import { describe, expect, it } from 'vitest';

import { buildRow } from './layout';
import { heldSeats, toggleHold } from './selection';

describe('toggleHold', () => {
  it('holds and releases a free seat', () => {
    const row = buildRow('A', 3);
    const held = toggleHold(row, 'A2');
    expect(heldSeats(held).map((s) => s.id)).toEqual(['A2']);
    expect(heldSeats(toggleHold(held, 'A2'))).toEqual([]);
  });

  it('never changes a sold seat', () => {
    const row = buildRow('A', 3, [1]);
    expect(toggleHold(row, 'A1')[0].state).toBe('sold');
  });
});
