import { describe, it, expect, vi, beforeEach } from "vitest";
import { POST } from "./route";
import * as rateLimit from "@/lib/rate-limit";

vi.mock("@/lib/rate-limit", async () => {
  const actual = await vi.importActual<typeof import("@/lib/rate-limit")>(
    "@/lib/rate-limit"
  );
  return {
    ...actual,
    isContactRateLimited: vi.fn().mockResolvedValue(false),
  };
});

const validPayload = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  service: "Software Engineering & Technology Solutions",
  businessDomain: "Technology & Software",
  message: "We need help architecting a multi-tenant platform.",
};

function makeRequest(
  body: unknown,
  headers: Record<string, string> = {}
): Request {
  return new Request("https://www.blackvave.com/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      host: "www.blackvave.com",
      origin: "https://www.blackvave.com",
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.mocked(rateLimit.isContactRateLimited).mockResolvedValue(false);
    delete process.env.CONTACT_EMAIL_API_KEY;
  });

  it("rejects mismatched Origin vs Host with 403", async () => {
    const res = await POST(
      makeRequest(validPayload, { origin: "https://evil.example" })
    );
    expect(res.status).toBe(403);
  });

  it("rejects non-JSON content-type with 415", async () => {
    const res = await POST(
      makeRequest(validPayload, { "content-type": "text/plain" })
    );
    expect(res.status).toBe(415);
  });

  it("rejects invalid payload with 400 and field errors", async () => {
    const res = await POST(makeRequest({ name: "A", email: "bad" }));
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.success).toBe(false);
    expect(data.fields).toBeDefined();
  });

  it("silently accepts honeypot submissions with delivered: false", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, honeypot: "bot-filled" })
    );
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ success: true, delivered: false });
  });

  it("returns 429 when rate limited", async () => {
    vi.mocked(rateLimit.isContactRateLimited).mockResolvedValueOnce(true);
    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(429);
  });

  it("accepts valid submission and reports delivered: false when email key is unset", async () => {
    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ success: true, delivered: false });
  });
});
