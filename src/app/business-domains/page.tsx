import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { DomainCard } from "@/components/business-domains/domain-card";
import { CTASection } from "@/components/cta-section";
import { businessDomains } from "@/data/business-domains";
import { buildBreadcrumbSchema } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Business Domains",
  description:
    "Explore BLACK VAVE CORPORATION's approved business domains across technology, HR, education, finance, agriculture, automobile, media, healthcare.",
  alternates: { canonical: "/business-domains" },
};

const connectedPages = [
  {
    title: "Services",
    href: "/services",
    description:
      "Existing delivery capabilities and technology services remain documented here.",
  },
  {
    title: "Solutions",
    href: "/solutions",
    description:
      "Solution categories such as HR, healthcare, education and publishing technology.",
  },
  {
    title: "Industries",
    href: "/industries",
    description:
      "Sector technology pages for healthcare, education, agriculture, manufacturing and more.",
  },
];

export default function BusinessDomainsPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Business Domains", path: "/business-domains" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        eyebrow="Business Domains"
        title="Eight Domains. One Corporation."
        description="BLACK VAVE CORPORATION presents its approved product and service business areas in one place — clearly separated from the technology we continue to build for clients."
      />

      <section className="py-16 md:py-20 bg-primary">
        <div className="container-main">
          <SectionHeader
            eyebrow="Overview"
            title="Explore the Business Domains"
            description="Each domain lists its products, services and representative use cases. Status labels show where an offering is open for enquiry, subject to confirmation or planned — no live inventory, pricing or operational claim is implied."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessDomains.map((domain, index) => (
              <Reveal key={domain.slug} delay={index * 0.04}>
                <DomainCard domain={domain} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-secondary border-t border-border">
        <div className="container-main">
          <SectionHeader
            eyebrow="Connected Content"
            title="Where Existing Content Lives"
            description="Business domains are an additional layer. Existing service, solution and industry pages remain the source of truth for delivery capabilities and sector technology."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {connectedPages.map((page, index) => (
              <Reveal key={page.href} delay={index * 0.05}>
                <Link
                  href={page.href}
                  className="group flex h-full flex-col justify-between p-7 border border-border bg-primary rounded-sm hover:border-accent/40 transition-colors duration-300"
                >
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-text mb-3 group-hover:text-accent transition-colors duration-300">
                      {page.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {page.description}
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 mt-6 text-text-dim group-hover:text-accent transition-colors duration-300" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Need Help Choosing the Right Domain?"
        description="Tell us what you are trying to achieve. We'll confirm the appropriate business domain, scope and next step before any commitment."
        primaryLabel="Talk to Our Team"
        secondaryLabel="Explore Existing Services"
        secondaryHref="/services"
      />
    </>
  );
}
