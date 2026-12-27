import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { ServiceIcon } from "@/components/ui/icon-map";
import { businessDomains, type BusinessDomain } from "@/data/business-domains";

function statusClass(status: BusinessDomain["status"]): string {
  if (status === "Enquiries welcome") return "text-success";
  if (status === "Planned offering") return "text-accent";
  return "text-text-muted";
}

export function BusinessDomainsPreview() {
  return (
    <section className="py-20 md:py-28 bg-secondary border-y border-border">
      <div className="container-main">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">
                Business Domains
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text text-balance">
                Eight Domains. One Corporation.
              </h2>
              <p className="mt-4 text-lg text-text-muted">
                BLACK VAVE is a multi-domain product and service company. These
                approved areas bring together customer technology work, delivered
                services and offerings with clearly stated status.
              </p>
            </div>
            <Link
              href="/business-domains"
              className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all group shrink-0"
            >
              All Business Domains
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
                <p className="text-sm text-text-muted leading-relaxed flex-grow">
                  {domain.shortDescription}
                </p>
                <div className="mt-5 pt-4 border-t border-border">
                  <span className={`text-xs font-medium ${statusClass(domain.status)}`}>
                    {domain.status}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
