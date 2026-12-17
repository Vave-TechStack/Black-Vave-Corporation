import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ServiceIcon } from "@/components/ui/icon-map";
import type { BusinessDomain } from "@/data/business-domains";

interface DomainHeroProps {
  domain: BusinessDomain;
}

export function DomainHero({ domain }: DomainHeroProps) {
  return (
    <section className="relative pt-28 md:pt-36 pb-16 md:pb-20 bg-primary overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 70% 10%, rgba(200,160,96,0.07) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(200,160,96,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(200,160,96,0.05) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
          maskImage:
            "radial-gradient(ellipse 60% 60% at 50% 0%, black 30%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 60% at 50% 0%, black 30%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative container-main">
        <Breadcrumbs
          items={[
            { label: "Business Domains", href: "/business-domains" },
            { label: domain.title },
          ]}
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-center">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                <ServiceIcon name={domain.icon} className="w-7 h-7 text-accent" />
              </div>
              <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em]">
                {domain.category}
              </p>
            </div>

            <h1 className="text-[31px] md:text-[43px] lg:text-[55px] font-bold text-text max-w-4xl leading-tight text-balance">
              {domain.title}
            </h1>
            <p className="mt-6 text-[13px] md:text-[15px] text-text-muted max-w-3xl leading-relaxed">
              {domain.shortDescription}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-primary font-semibold text-base rounded-sm hover:bg-accent-light transition-colors duration-300 group"
              >
                Enquire About This Domain
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href="#overview"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border-light text-text font-semibold text-base rounded-sm hover:border-accent hover:text-accent transition-colors duration-300"
              >
                Explore the Domain
              </a>
            </div>
          </div>

          <div className="hidden lg:flex justify-end" aria-hidden="true">
            <div className="w-56 h-56 rounded-full border border-accent/20 flex items-center justify-center">
              <ServiceIcon
                name={domain.icon}
                className="w-24 h-24 text-accent/25"
              />
            </div>
          </div>
        </div>

        <p className="mt-10 inline-flex items-center gap-2 px-4 py-2 border border-accent/30 bg-accent/5 rounded-sm text-sm text-text-muted">
          <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
          {domain.status}
        </p>
      </div>
    </section>
  );
}
