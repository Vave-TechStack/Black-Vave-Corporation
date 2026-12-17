import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { industries } from "@/data/industries";
import { getBusinessDomainsForIndustry } from "@/data/industry-domain-links";

function DomainLinks({ industrySlug }: { industrySlug: string }) {
  const domains = getBusinessDomainsForIndustry(industrySlug);

  return (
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
  );
}

export function IndustryDomainLinks({ industrySlug }: { industrySlug: string }) {
  return (
    <section className="py-16 md:py-20 bg-secondary border-y border-border">
      <div className="container-main">
        <SectionHeader
          eyebrow="Business Domains"
          title="Related Approved Business Domains"
          description="This industry's technology content connects to the relevant approved business domains. Domain pages remain the source of truth for product, service and availability status."
          className="mb-8"
        />
        <DomainLinks industrySlug={industrySlug} />
      </div>
    </section>
  );
}

export function IndustryDomainCrossLinks() {
  return (
    <section className="py-16 md:py-20 bg-secondary border-t border-border">
      <div className="container-main">
        <SectionHeader
          eyebrow="Business Domains"
          title="Industry-to-Domain Connections"
          description="Sector pages stay focused on the industries we serve. These links show which approved Business Domains are relevant without duplicating domain detail here."
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((industry, index) => (
            <Reveal key={industry.slug} delay={index * 0.04}>
              <div className="h-full p-6 border border-border bg-primary rounded-sm">
                <h3 className="text-base font-heading font-semibold text-text mb-4">
                  {industry.title}
                </h3>
                <DomainLinks industrySlug={industry.slug} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
