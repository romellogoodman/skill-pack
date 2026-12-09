import { createHash } from "node:crypto";

// 10,000 buckets gives rollouts a resolution of 0.01%.
export const BUCKETS = 10000;

/**
 * Which bucket (0..9999) a user falls in for a given flag.
 * The flag key is part of the hash input, so each flag orders users differently.
 */
export function bucketFor(flagKey, userId) {
  const digest = createHash("sha1").update(`${flagKey}:${userId}`).digest();
  return digest.readUInt32BE(0) % BUCKETS;
}

/**
 * Decide whether `user` ({ id, plan }) gets `flag`. Rules are checked in order;
 * the first one that applies wins.
 */
export function evaluate(flag, user) {
  // 1. Kill switch: a disabled flag is off for everyone, allow list included.
  if (!flag.enabled) return { on: false, reason: "flag disabled" };

  // 2. Deny list always wins.
  if (flag.deny && flag.deny.includes(user.id)) return { on: false, reason: "on deny list" };

  // 3. Allow list skips the plan filter and the percentage.
  if (flag.allow && flag.allow.includes(user.id)) return { on: true, reason: "on allow list" };

  // 4. Plan filter: if the flag names plans, other plans never get it.
  if (flag.plans && flag.plans.length && !flag.plans.includes(user.plan)) {
    return { on: false, reason: `plan ${user.plan} not targeted` };
  }

  // 5. Percentage: a user is in when their bucket is below the threshold.
  //    Raising the percentage only adds users; nobody already in drops out.
  const bucket = bucketFor(flag.key, user.id);
  const threshold = Math.round(flag.rolloutPercent * (BUCKETS / 100));
  return bucket < threshold
    ? { on: true, reason: `bucket ${bucket} < ${threshold}` }
    : { on: false, reason: `bucket ${bucket} >= ${threshold}` };
}
