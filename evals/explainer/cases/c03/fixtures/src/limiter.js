// One bucket per API key. A bucket holds up to `capacity` tokens and gains
// `refillPerSecond` tokens every second, never going above capacity. Each
// request spends `cost` tokens; if the bucket can't cover the cost the request
// is rejected and nothing is spent.

export class TokenBucketLimiter {
  constructor(config) {
    this.plans = config.plans;
    this.idleEvictMs = config.idleEvictSeconds * 1000;
    this.buckets = new Map();
  }

  /**
   * @param {string} key   API key
   * @param {string} plan  "free" | "pro"
   * @param {number} cost  tokens this request spends
   * @param {number} now   ms since epoch
   */
  take(key, plan, cost, now = Date.now()) {
    const limits = this.plans[plan] ?? this.plans.free;
    let bucket = this.buckets.get(key);

    // A key we haven't seen (or one we evicted) starts with a full bucket.
    if (!bucket) {
      bucket = { tokens: limits.capacity, updatedAt: now };
      this.buckets.set(key, bucket);
    }

    const elapsedSeconds = (now - bucket.updatedAt) / 1000;
    bucket.tokens = Math.min(limits.capacity, bucket.tokens + elapsedSeconds * limits.refillPerSecond);
    bucket.updatedAt = now;

    if (bucket.tokens >= cost) {
      bucket.tokens -= cost;
      return { allowed: true, limit: limits.capacity, remaining: Math.floor(bucket.tokens), retryAfterSeconds: 0 };
    }

    const missing = cost - bucket.tokens;
    return {
      allowed: false,
      limit: limits.capacity,
      remaining: Math.floor(bucket.tokens),
      retryAfterSeconds: Math.ceil(missing / limits.refillPerSecond),
    };
  }

  /** Drop buckets nobody has touched for a while. Called on a timer by the gateway. */
  evictIdle(now = Date.now()) {
    for (const [key, bucket] of this.buckets) {
      if (now - bucket.updatedAt > this.idleEvictMs) this.buckets.delete(key);
    }
  }
}
