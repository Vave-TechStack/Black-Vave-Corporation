import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getBusinessDomain } from "@/data/business-domains";

const domainSlugsBySolution: Record<string, string[]> = {
  "ai-business-automation": [
    "technology-software",
    "finance",
    "healthcare",
    "education-training",
  ],
  "enterprise-workflow-platforms": [
    "technology-software",
    "hr-workforce",
    "finance",
  ],
  "custom-business-applications": ["technology-software"],
  "digital-commerce-platforms": [
    "technology-software",
    "media-marketing",
    "automobile-spare-parts",
  ],
  "customer-experience-platforms": [
    "technology-software",
    "media-marketing",
    "healthcare",
  ],
  "hr-workforce-solutions": ["hr-workforce", "technology-software"],
  "healthcare-technology": ["healthcare", "technology-software"],
  "education-technology": ["education-training", "technology-software"],
  "publishing-digital-content": ["media-marketing", "technology-software"],
  "data-analytics-platforms": [
    "technology-software",
    "finance",
    "agriculture",
  ],
};

export function SolutionDomainLinks({ solutionSlug }: { solutionSlug: string }) {
  const slugs = domainSlugsBySolution[solutionSlug] ?? ["technology-software"];
  const domains = slugs.flatMap((slug) => {
    const domain = getBusinessDomain(slug);
    return domain ? [domain] : [];
  });

  if (domains.length === 0) return null;

  return (
    <div className="mt-5 pt-5 border-t border-border">
      <h3 className="text-xs font-semibold text-text uppercase tracking-wider mb-3">
        Related Business Domains
      </h3>
      <div className="flex flex-wrap gap-2">
        {domains.map((domain) => (
          <Link
            key={domain.slug}
            href={`/business-domains/${domain.slug}`}
            className="inline-flex items-center gap-1.5 text-xs text-accent border border-accent/20 hover:border-accent/50 rounded-full px-3 py-1 transition-colors duration-200"
          >
            {domain.title}
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}
