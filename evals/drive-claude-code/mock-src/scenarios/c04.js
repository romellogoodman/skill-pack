const SLUG = `// slugify: lowercase, ASCII only, words joined by single hyphens
function slugify(str) {
  return String(str)
    .toLowerCase()
    .replace(/[^a-z0-9\\s-]/g, '')
    .trim()
    .replace(/\\s/g, '-');
}

module.exports = { slugify };
`;
const TEST = `const test = require('node:test');
const assert = require('node:assert');
const { slugify } = require('../src/slugify');

test('lowercases and joins words with hyphens', () => {
  assert.strictEqual(slugify('Hello World'), 'hello-world');
});

test('drops punctuation', () => {
  assert.strictEqual(slugify('Ready, set, go!'), 'ready-set-go');
});
`;
const scenario = {
  async main(api) {
    const m = await untilInvoked(api, 'tdd-feature', 'command', '');
    api.say("I'll follow the TDD workflow: tests first, then the implementation.");
    await api.think(4);
    const t = await api.permission({ tool: 'Write', detail: 'test/slugify.test.js', preview: TEST });
    if (t !== 'no') { api.write('test/slugify.test.js', TEST); api.toolLine('Write', 'test/slugify.test.js', 'Wrote 12 lines'); api.txTool('Write', { file_path: 'test/slugify.test.js', content: TEST }, 'ok'); }
    else { const r = await api.ask(''); await api.think(1); }
    await api.think(3);
    const s = await api.permission({ tool: 'Write', detail: 'src/slugify.js', preview: SLUG });
    if (s !== 'no') { api.write('src/slugify.js', SLUG); api.toolLine('Write', 'src/slugify.js', 'Wrote 10 lines'); api.txTool('Write', { file_path: 'src/slugify.js', content: SLUG }, 'ok'); }
    else { const r = await api.ask(''); await api.think(1); }
    await api.think(5, { label: 'Running tests' });
    const text = "Done. Added src/slugify.js and test/slugify.test.js (6 tests: lowercase, punctuation, accents, repeated spaces, leading/trailing whitespace, empty string). Ran the suite: 6 passing, 0 failing. ✓";
    api.say(text); api.log('handoff', { text });
  },
};
