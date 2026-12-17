import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { solutions } from "@/data/solutions";
import { SolutionDomainLinks } from "@/components/solutions/domain-cross-links";
import { CTASection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore the software platforms and technology solutions BLACK VAVE builds for customers, with clear links to the approved Business Domains. Listed solutions are customer engagements, not claims of live BVC-operated products.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Technology Solutions Built for Customers"
        description="We build software platforms and technology solutions around specific business challenges, and connect each category to the approved Business Domains that own the related services."
      />

      <section className="py-8 md:py-10 bg-secondary border-y border-border">
        <div className="container-main flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="max-w-3xl">
            <p className="text-accent text-xs font-semibold uppercase tracking-[0.18em] mb-2">
              Scope Note
            </p>
            <p className="text-sm md:text-base text-text-muted leading-relaxed">
              The categories below describe platforms and technology we can build
              for customers under an agreed scope. A description does not mean a
              product is live, hosted or operated by BLACK VAVE. BVC-owned product
              concepts that are under development or planned are labelled as such
              on the Business Domains pages.
            </p>
          </div>
          <Link
            href="/business-domains"
            className="inline-flex items-center gap-2 text-accent font-semibold shrink-0 hover:gap-3 transition-all"
          >
            View Business Domains
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-primary">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {solutions.map((solution, index) => (
              <Reveal key={solution.slug} delay={index * 0.05}>
                <div
                  id={solution.slug}
                  className="group h-full flex flex-col p-8 border border-border bg-secondary rounded-sm hover:border-accent/40 transition-colors duration-300 scroll-mt-24"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h2 className="text-2xl font-heading font-semibold text-text group-hover:text-accent transition-colors duration-300">
                      {solution.title}
                    </h2>
                    <ArrowUpRight className="w-5 h-5 text-text-dim group-hover:text-accent transition-colors duration-300" />
                  </div>
                  <p className="text-base text-text-muted leading-relaxed mb-6 flex-grow">
                    {solution.description}
                  </p>
                  <div className="mb-6">
                    <h3 className="text-xs font-semibold text-text uppercase tracking-wider mb-3">
                      Key Features
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {solution.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-3 py-1 text-xs text-text-muted border border-border rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-xs text-text-dim mr-1">Built for:</span>
                    {solution.industries.map((industry) => (
                      <span
                        key={industry}
                        className="text-xs text-accent/80 border border-accent/20 rounded-full px-3 py-1"
                      >
                        {industry}
                      </span>
                    ))}
                  </div>
                  <SolutionDomainLinks solutionSlug={solution.slug} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Have a Specific Challenge in Mind?"
        description="Talk to our team about which solution fits your organization's needs and how we can design a custom approach."
        primaryLabel="Discuss Your Project"
        secondaryLabel="Explore Our Services"
        secondaryHref="/services"
      />
    </>
  );
}
