import { getBusinessDomain, type BusinessDomain } from "@/data/business-domains";

/**
 * Cross-links between existing industry pages and the approved Business Domains.
 * This mapping is presentation-only: industry and domain source data stay unchanged.
 */
export const industryDomainSlugs: Record<string, string[]> = {
  healthcare: ["healthcare", "technology-software", "hr-workforce"],
  education: ["education-training", "technology-software"],
  "financial-services": ["finance", "technology-software"],
  "retail-ecommerce": [
    "technology-software",
    "media-marketing",
    "automobile-spare-parts",
  ],
  publishing: ["media-marketing", "technology-software"],
  manufacturing: [
    "technology-software",
    "automobile-spare-parts",
  ],
  "real-estate": ["technology-software"],
  "professional-services": ["hr-workforce", "finance", "technology-software"],
  agriculture: ["agriculture", "technology-software"],
  "startups-smes": [
    "technology-software",
    "hr-workforce",
    "finance",
    "media-marketing",
  ],
  "enterprise-organizations": [
    "technology-software",
    "hr-workforce",
    "finance",
    "healthcare",
    "education-training",
  ],
};

export function getBusinessDomainsForIndustry(slug: string): BusinessDomain[] {
  return (industryDomainSlugs[slug] ?? []).flatMap((domainSlug) => {
    const domain = getBusinessDomain(domainSlug);
    return domain ? [domain] : [];
  });
}
