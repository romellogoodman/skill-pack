#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { run } from '../src/run.js';

const { values } = parseArgs({
  options: {
    config: { type: 'string', short: 'c', default: 'feeds.yaml' },
    out: { type: 'string', short: 'o', default: 'snapshots' },
    format: { type: 'string', short: 'f', default: 'json' },
  },
});

run(values).catch((error) => {
  console.error(`feedsnap: ${error.message}`);
  process.exitCode = 1;
});
