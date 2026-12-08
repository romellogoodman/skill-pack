import { readFileSync } from "node:fs";
import { TokenBucketLimiter } from "./limiter.js";

const config = JSON.parse(readFileSync(new URL("../config/limits.json", import.meta.url), "utf8"));

export function rateLimit({ planFor }) {
  const limiter = new TokenBucketLimiter(config);
  setInterval(() => limiter.evictIdle(), 60_000).unref();

  return function rateLimitMiddleware(req, res, next) {
    const apiKey = req.get("x-api-key");
    if (!apiKey) {
      // Unauthenticated calls are turned away before they touch a bucket.
      return res.status(401).json({ error: "missing_api_key" });
    }

    const route = `${req.method} ${req.baseUrl}${req.route?.path ?? req.path}`;
    const cost = config.costs[route] ?? config.costs.default;
    const result = limiter.take(apiKey, planFor(apiKey), cost);

    res.set("X-RateLimit-Limit", String(result.limit));
    res.set("X-RateLimit-Remaining", String(result.remaining));

    if (!result.allowed) {
      res.set("Retry-After", String(result.retryAfterSeconds));
      return res.status(429).json({ error: "rate_limited", retryAfterSeconds: result.retryAfterSeconds });
    }
    next();
  };
}
