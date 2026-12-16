import { readFile } from 'node:fs/promises';
import { parse } from 'yaml';

export async function loadConfig(path) {
  const text = await readFile(path, 'utf8');
  const config = parse(text);

  if (!config || !Array.isArray(config.feeds) || config.feeds.length === 0) {
    throw new Error(`${path} lists no feeds`);
  }
  for (const feed of config.feeds) {
    if (!feed.name || !feed.url) {
      throw new Error(`${path}: every feed needs a name and a url`);
    }
  }

  return { feeds: config.feeds, retries: config.retries ?? 1 };
}
