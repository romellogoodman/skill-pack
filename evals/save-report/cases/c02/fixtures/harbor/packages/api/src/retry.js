const MAX_RETRIES = 5;
const BASE_DELAY_MS = 200;
const MAX_DELAY_MS = 30_000;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function delayFor(attempt, random = Math.random) {
  const ceiling = Math.min(BASE_DELAY_MS * 2 ** attempt, MAX_DELAY_MS);
  // full jitter: anywhere between 0 and the ceiling
  return Math.floor(random() * ceiling);
}

export async function withRetry(fn) {
  let lastError;
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      // client errors won't succeed on retry; 429 is the exception
      if (err.status >= 400 && err.status < 500 && err.status !== 429) throw err;
      await sleep(delayFor(attempt));
    }
  }
  throw lastError;
}
