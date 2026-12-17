import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { businessDomains } from "@/data/business-domains";

const streams = [
  {
    title: "Services delivered to customers",
    description:
      "Scoped software engineering, manpower supply, recruitment, HR consultancy, training and domain-focused support. Each engagement is defined by its own requirements, deliverables and handover.",
    boundary: "Customer services",
  },
  {
    title: "Customer software platforms",
    description:
      "Applications, portals, HRMS, hospital workflow tools and other technology built or configured for a customer's own environment. These are customer solutions, not BVC-operated products.",
    boundary: "Built for customers",
  },
  {
    title: "BVC-developed products and platforms",
    description:
      "Reusable product concepts and subscription ideas are described separately with availability labels. Under development and Planned offerings are not presented as live services.",
    boundary: "Product intent, clearly labelled",
  },
];

export function BusinessModelOverview() {
  return (
    <section className="py-20 md:py-24 bg-secondary border-y border-border">
      <div className="container-main">
        <SectionHeader
          eyebrow="Business Model"
          title="One Company, Clear Engagement Boundaries"
          description={`BLACK VAVE works across ${businessDomains.length} approved business domains. We keep customer-delivered services, customer-built technology and BVC product concepts separate so no offering is mistaken for an operational product or an unapproved capability.`}
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {streams.map((stream, index) => (
            <Reveal key={stream.title} delay={index * 0.06}>
              <article className="h-full flex flex-col p-7 border border-border bg-primary rounded-sm hover:border-accent/40 transition-colors duration-300">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-3">
                  {stream.boundary}
                </p>
                <h3 className="text-xl font-heading font-semibold text-text mb-4">
                  {stream.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed flex-grow">
                  {stream.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4">
          <Link
            href="/business-domains"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border-light text-text text-sm font-medium rounded-sm hover:border-accent hover:text-accent transition-colors duration-300"
          >
            Explore All Business Domains
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/business-domains/technology-software"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border-light text-text text-sm font-medium rounded-sm hover:border-accent hover:text-accent transition-colors duration-300"
          >
            Technology &amp; Software Detail
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
