import { loadConfig } from './config.js';
import { fetchFeed } from './fetchFeed.js';
import { writeSnapshot } from './snapshot.js';

export async function run({ config: configPath, out, format }) {
  const config = await loadConfig(configPath);

  const settled = await Promise.allSettled(
    config.feeds.map((feed) => fetchFeed(feed, config.retries)),
  );

  const results = [];
  settled.forEach((outcome, index) => {
    if (outcome.status === 'fulfilled') {
      results.push(outcome.value);
    } else {
      console.error(`skipped ${config.feeds[index].name}: ${outcome.reason.message}`);
    }
  });

  if (results.length === 0) {
    throw new Error('no feed could be fetched');
  }

  const file = await writeSnapshot(results, { out, format });
  console.log(`wrote ${file} (${results.length} of ${config.feeds.length} feeds)`);
}
