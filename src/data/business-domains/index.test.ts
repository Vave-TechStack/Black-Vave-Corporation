import { describe, it, expect } from "vitest";
import {
  businessDomains,
  businessDomainOptions,
  getBusinessDomain,
} from "./index";

describe("businessDomains catalog", () => {
  it("contains the 8 canonical business domains with unique slugs", () => {
    expect(businessDomains).toHaveLength(8);
    const slugs = businessDomains.map((d) => d.slug);
    expect(new Set(slugs).size).toBe(8);
  });

  it("exposes matching businessDomainOptions titles", () => {
    expect(businessDomainOptions).toEqual(businessDomains.map((d) => d.title));
  });

  it("looks up domains by slug and returns undefined for unknown slugs", () => {
    expect(getBusinessDomain("technology-software")?.title).toBe(
      "Technology & Software"
    );
    expect(getBusinessDomain("nonexistent-domain")).toBeUndefined();
  });
});
