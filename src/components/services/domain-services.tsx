import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { ServiceIcon } from "@/components/ui/icon-map";
import { businessDomains, type BusinessDomain } from "@/data/business-domains";

function summaryItems(domain: BusinessDomain): string[] {
  if (domain.businessModel && domain.businessModel.length > 0) {
    return domain.businessModel.slice(0, 4).map((item) => item.type);
  }
  return domain.services.slice(0, 3).map((item) => item.title);
}

function statusClass(status: BusinessDomain["status"]): string {
  if (status === "Enquiries welcome") return "text-success";
  if (status === "Planned offering") return "text-accent";
  return "text-text-muted";
}

export function DomainServices() {
  return (
    <section className="py-20 md:py-24 bg-secondary border-y border-border">
      <div className="container-main">
        <SectionHeader
          eyebrow="Business Domains"
          title="Domain Services Across the Corporation"
          description="Alongside the detailed technology services above, BLACK VAVE covers workforce, recruitment, HR consultancy, training, finance support, agriculture, automobile, media, healthcare and food-related service areas. This summary links to the approved Business Domains instead of duplicating their detail pages."
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {businessDomains.map((domain, index) => (
            <Reveal key={domain.slug} delay={index * 0.04}>
              <Link
                href={`/business-domains/${domain.slug}`}
                className="group h-full flex flex-col p-6 border border-border bg-primary rounded-sm hover:border-accent/40 transition-colors duration-300"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-11 h-11 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/15 transition-colors duration-300">
                    <ServiceIcon name={domain.icon} className="w-5 h-5 text-accent" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-text-dim group-hover:text-accent transition-colors duration-300" />
                </div>

                <h3 className="text-lg font-heading font-semibold text-text mb-2 group-hover:text-accent transition-colors duration-300">
                  {domain.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed mb-5 flex-grow">
                  {domain.shortDescription}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {summaryItems(domain).map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 text-xs text-text-muted border border-border rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-border">
                  <span className={`text-xs font-medium ${statusClass(domain.status)}`}>
                    {domain.status}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 max-w-4xl text-sm text-text-dim leading-relaxed">
          Availability, requirements and scope distinctions stay on each Business
          Domain page. Subject-to-confirmation and planned offerings are not
          represented as active operations.
        </p>
      </div>
    </section>
  );
}
