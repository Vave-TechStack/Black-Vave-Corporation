import { describe, it, expect } from "vitest";
import {
  InMemoryRateLimiter,
  UpstashRateLimiter,
  FailClosedRateLimiter,
  createRateLimiter,
  extractClientIp,
} from "./rate-limit";

describe("InMemoryRateLimiter", () => {
  it("allows requests within limit and blocks when exceeded", async () => {
    const limiter = new InMemoryRateLimiter(60_000, 2);

    expect(await limiter.isRateLimited("contact:1.2.3.4")).toBe(false);
    expect(await limiter.isRateLimited("contact:1.2.3.4")).toBe(false);
    expect(await limiter.isRateLimited("contact:1.2.3.4")).toBe(true);

    // Different key remains unaffected
    expect(await limiter.isRateLimited("contact:5.6.7.8")).toBe(false);
  });
});

describe("UpstashRateLimiter", () => {
  it("allows when Redis limit succeeds and blocks when exceeded", async () => {
    const allowLimiter = new UpstashRateLimiter(
      { limit: async () => ({ success: true }) },
      5
    );
    expect(await allowLimiter.isRateLimited("contact:1.2.3.4")).toBe(false);

    const denyLimiter = new UpstashRateLimiter(
      { limit: async () => ({ success: false }) },
      5
    );
    expect(await denyLimiter.isRateLimited("contact:1.2.3.4")).toBe(true);
  });

  it("fails closed when Redis throws an error", async () => {
    const failingLimiter = new UpstashRateLimiter(
      {
        limit: async () => {
          throw new Error("ECONNREFUSED");
        },
      },
      5
    );

    expect(await failingLimiter.isRateLimited("contact:1.2.3.4")).toBe(true);
  });
});

describe("createRateLimiter configuration behavior", () => {
  it("fails closed in production when Redis env vars are missing", async () => {
    const env = process.env as Record<string, string | undefined>;
    const prevEnv = env.NODE_ENV;
    const prevUrl = env.UPSTASH_REDIS_REST_URL;
    const prevToken = env.UPSTASH_REDIS_REST_TOKEN;

    try {
      env.NODE_ENV = "production";
      delete env.UPSTASH_REDIS_REST_URL;
      delete env.UPSTASH_REDIS_REST_TOKEN;

      const limiter = await createRateLimiter();
      expect(limiter).toBeInstanceOf(FailClosedRateLimiter);
      expect(await limiter.isRateLimited("contact:1.2.3.4")).toBe(true);
    } finally {
      env.NODE_ENV = prevEnv;
      if (prevUrl !== undefined) env.UPSTASH_REDIS_REST_URL = prevUrl;
      if (prevToken !== undefined) env.UPSTASH_REDIS_REST_TOKEN = prevToken;
    }
  });

  it("uses InMemoryRateLimiter in non-production when Redis env vars are missing", async () => {
    const env = process.env as Record<string, string | undefined>;
    const prevEnv = env.NODE_ENV;
    const prevUrl = env.UPSTASH_REDIS_REST_URL;
    const prevToken = env.UPSTASH_REDIS_REST_TOKEN;

    try {
      env.NODE_ENV = "development";
      delete env.UPSTASH_REDIS_REST_URL;
      delete env.UPSTASH_REDIS_REST_TOKEN;

      const limiter = await createRateLimiter();
      expect(limiter).toBeInstanceOf(InMemoryRateLimiter);
      expect(await limiter.isRateLimited("contact:1.2.3.4")).toBe(false);
    } finally {
      env.NODE_ENV = prevEnv;
      if (prevUrl !== undefined) env.UPSTASH_REDIS_REST_URL = prevUrl;
      if (prevToken !== undefined) env.UPSTASH_REDIS_REST_TOKEN = prevToken;
    }
  });
});

describe("extractClientIp", () => {
  it("prefers x-vercel-forwarded-for when present", () => {
    const headers = new Headers({
      "x-vercel-forwarded-for": "203.0.113.10",
      "x-forwarded-for": "198.51.100.99",
    });
    expect(extractClientIp(headers)).toBe("203.0.113.10");
  });

  it("uses rightmost x-forwarded-for IP to prevent client spoofing behind GCP proxies", () => {
    const headers = new Headers({
      "x-forwarded-for": "10.0.0.1, 198.51.100.50, 203.0.113.42",
    });
    expect(extractClientIp(headers)).toBe("203.0.113.42");
  });

  it("returns unknown when headers are missing or malformed", () => {
    expect(extractClientIp(new Headers())).toBe("unknown");
    expect(
      extractClientIp(new Headers({ "x-forwarded-for": "not-an-ip!!" }))
    ).toBe("unknown");
  });
});
