import { readdir, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;

const assets = [];
for (const name of await readdir(join(DIST, 'assets'))) {
  const info = await stat(join(DIST, 'assets', name));
  assets.push({ file: `assets/${name}`, bytes: info.size });
}

await writeFile(
  join(DIST, 'manifest.json'),
  `${JSON.stringify({ builtAt: new Date().toISOString(), assets }, null, 2)}\n`,
);
console.log(`manifest.json: ${assets.length} assets`);
