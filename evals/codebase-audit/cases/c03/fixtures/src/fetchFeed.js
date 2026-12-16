import fetch from 'node-fetch';
import { parseItems } from './parseItems.js';

const TIMEOUT_MS = 10_000;

export async function fetchFeed(feed, retries) {
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(feed.url, {
        headers: { accept: 'application/rss+xml, application/atom+xml, text/xml' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`${feed.url} answered ${response.status}`);
      const xml = await response.text();
      return { name: feed.name, url: feed.url, items: parseItems(xml) };
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError;
}
