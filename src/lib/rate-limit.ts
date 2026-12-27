/** Rate-limiting using @upstash/ratelimit with Upstash Redis.
 *
 * Provides distributed rate limiting across Vercel serverless instances.
 * Uses atomic INCR operations with PX expiry to avoid race conditions.
 * Falls back to in-memory limiter when Redis is not configured (for local dev).
 * Fail-closed: if Redis is unavailable in production, requests are rejected.
 *
 * Keys are namespaced with "contact_rate_limit:" prefix so contact submission
 * counters are like "contact_rate_limit:{ip}".
 */

/**
 * Wraps the Upstash Ratelimit to provide the expected `isRateLimited(key)`
 * interface used by route.ts.
 */
export class UpstashRateLimiter {
  private readonly ratelimit: any;
  private readonly max: number;

  constructor(ratelimit: any, max: number) {
    this.ratelimit = ratelimit;
    this.max = max;
  }

  async isRateLimited(clientKey: string): Promise<boolean> {
    try {
      const response = await this.ratelimit.limit(clientKey);
      return response.success === false || response.success === undefined;
    } catch (error) {
      // Fail-closed: if Redis is unavailable, reject the request.
      console.error("[rate-limit] Redis error during rate limit check:", error);
      return true; // Fail closed - reject request
    }
  }

  async resetKey(clientKey: string): Promise<void> {
    // Upstash Ratelimit doesn't have a direct del method.
    // We'll rely on the expiry TTL for automatic expiry.
    return Promise.resolve();
  }
}

/**
 * Creates a Redis-based rate limiter using Upstash.
 * Returns null when Redis credentials are not configured.
 * Uses dynamic imports to avoid module initialization issues during Next.js build.
 */
async function createUpstashRateLimiter(): Promise<UpstashRateLimiter | null> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!redisUrl || !redisToken) {
    return null;
  }

  try {
    // Dynamic imports to avoid module initialization issues during build.
    const { Ratelimit } = await import("@upstash/ratelimit");
    const { Redis } = await import("@upstash/redis");

    const redis = Redis.fromEnv();
    // Sliding window: 5 requests per 10 minutes (600000 ms)
    // This matches the original in-memory policy.
    const baseRatelimit = new Ratelimit({
      redis: redis,
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      prefix: "contact_rate_limit",
      analytics: false, // analytics only, not used for enforcement
    });

    return new UpstashRateLimiter(baseRatelimit, 5);
  } catch (error) {
    // If Redis setup fails, return null - caller will fall back to in-memory.
    console.error("[rate-limit] Failed to initialize Upstash rate limiter:", error);
    return null;
  }
}

/**
 * In-memory rate limiter for local development and tests.
 * Not suitable for production multi-instance or serverless deployments.
 * State is lost on process restart and not shared across instances.
 */
export class InMemoryRateLimiter {
  private store = new Map<string, { count: number; resetAt: number }>();
  private lastCleanup = 0;
  private static readonly CLEANUP_INTERVAL_MS = 60_000;

  private windowMs: number;
  private max: number;
  private maxEntries: number;

  constructor(windowMs: number, max: number, maxEntries: number = 10000) {
    this.windowMs = windowMs;
    this.max = max;
    this.maxEntries = maxEntries;
  }

  async isRateLimited(key: string): Promise<boolean> {
    const now = Date.now();

    // 1. Look up the requested client's existing entry (O(1)).
    let entry = this.store.get(key);

    // 2. If that entry is expired, remove it.
    if (entry && now > entry.resetAt) {
      this.store.delete(key);
      entry = undefined;
    }

    // 3. Periodic cleanup: run at most once per interval. This is O(n)
    //    but does not run on every request. It removes expired entries
    //    that belong to other clients.
    if (now - this.lastCleanup > InMemoryRateLimiter.CLEANUP_INTERVAL_MS) {
      for (const [k, v] of Array.from(this.store)) {
        if (now > v.resetAt) {
          this.store.delete(k);
        }
      }
      this.lastCleanup = now;
    }

    // 4. If the entry exists and is still active, process the request
    //    without evicting any entry.
    if (entry) {
      entry.count += 1;
      return Promise.resolve(entry.count > this.max);
    }

    // 5. Only when the key does not exist and a new entry must be
    //    inserted: check capacity and evict if necessary.
    if (this.store.size >= this.maxEntries) {
      // Evict the entry with the earliest expiry. This scan is O(n).
      // The current key is not in the store, so it cannot be evicted.
      let earliestKey: string | undefined;
      let earliestExpiry = Infinity;
      for (const [k, v] of Array.from(this.store)) {
        if (v.resetAt < earliestExpiry) {
          earliestExpiry = v.resetAt;
          earliestKey = k;
        }
      }
      if (earliestKey) {
        this.store.delete(earliestKey);
      }
    }

    this.store.set(key, { count: 1, resetAt: now + this.windowMs });
    return Promise.resolve(false);
  }

  async resetKey(key: string): Promise<void> {
    this.store.delete(key);
    return Promise.resolve();
  }
}

/**
 * RateLimiter interface for consistent usage.
 */
export interface RateLimiter {
  isRateLimited(key: string): Promise<boolean>;
  resetKey(key: string): Promise<void>;
}

/**
 * Fail-closed rate limiter used in production when Redis is not configured.
 * Rejects all requests rather than silently falling back to per-instance memory.
 */
export class FailClosedRateLimiter implements RateLimiter {
  private logged = false;

  async isRateLimited(_key: string): Promise<boolean> {
    if (!this.logged) {
      this.logged = true;
      console.error(
        "[rate-limit] Production rate limiting is misconfigured: UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are required. Failing closed."
      );
    }
    return true;
  }

  async resetKey(_key: string): Promise<void> {
    return Promise.resolve();
  }
}

/**
 * Extracts the client IP from trusted proxy headers without trusting
 * client-spoofable leftmost X-Forwarded-For values.
 *
 * - On Vercel: `x-vercel-forwarded-for` is set by Vercel's edge.
 * - On GCP Cloud Run / Cloud Load Balancing: the proxy appends the
 *   connecting client IP to the right of `x-forwarded-for`.
 */
export function extractClientIp(headers: Pick<Headers, "get">): string {
  const vercelIp = headers.get("x-vercel-forwarded-for");
  if (vercelIp) {
    const candidate = vercelIp.split(",")[0]?.trim();
    if (candidate && /^[a-fA-F0-9:.]+$/.test(candidate)) {
      return candidate;
    }
  }

  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const parts = forwardedFor
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    const rightmost = parts[parts.length - 1];
    if (rightmost && /^[a-fA-F0-9:.]+$/.test(rightmost)) {
      return rightmost;
    }
  }

  return "unknown";
}

/**
 * Factory function to create the appropriate rate limiter instance.
 * Uses dynamic imports to avoid module initialization issues during Next.js build.
 *
 * Returns a Redis-based rate limiter when UPSTASH_REDIS_REST_URL and
 * UPSTASH_REDIS_REST_TOKEN are configured.
 * In production without Redis credentials, returns a FailClosedRateLimiter
 * so protection is never silently disabled across serverless instances.
 * In non-production (development/test), falls back to InMemoryRateLimiter.
 */
export async function createRateLimiter(): Promise<RateLimiter> {
  const redisLimiter = await createUpstashRateLimiter();

  if (redisLimiter) {
    // Redis-based limiter is configured with the correct sliding window (5 per 10m).
    // The caller (route.ts) uses isRateLimited() which will fail-closed if Redis errors.
    return redisLimiter;
  }

  if (process.env.NODE_ENV === "production") {
    return new FailClosedRateLimiter();
  }

  // In-memory limiter for local development / tests only.
  return new InMemoryRateLimiter(
    Number(process.env.CONTACT_RATE_LIMIT_WINDOW_MS || 10 * 60 * 1000),
    Number(process.env.CONTACT_RATE_LIMIT_MAX || 5)
  );
}

/**
 * Shared rate limiter instance for the contact endpoint.
 * Created lazily to avoid module initialization issues during Next.js build.
 *
 * Note: This is a promise that resolves to the actual rate limiter.
 * Callers must await it before using.
 */
export const contactRateLimiterPromise = createRateLimiter();

/**
 * Convenience wrapper that resolves the rate limiter and calls isRateLimited.
 * Used by route.ts to avoid needing to await the limiter instance first.
 */
export async function isContactRateLimited(key: string): Promise<boolean> {
  const limiter = await contactRateLimiterPromise;
  return limiter.isRateLimited(key);
}