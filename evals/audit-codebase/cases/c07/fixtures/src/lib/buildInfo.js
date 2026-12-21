import { readFileSync } from 'node:fs';

export function getBuildInfo() {
  const pkg = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
  return {
    version: pkg.version,
    date: new Date().toISOString().slice(0, 10),
  };
}
