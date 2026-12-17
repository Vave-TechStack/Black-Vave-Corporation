import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { ServiceCard } from "@/components/services/service-card";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui/reveal";
import { DomainServices } from "@/components/services/domain-services";
import { CTASection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore BLACK VAVE CORPORATION services across technology, HR and workforce, education and training, finance support, agriculture, automobile, media, healthcare and food domains. Existing service detail pages remain the source of truth.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Capabilities Across Nine Business Domains"
        description="From software engineering and dedicated teams to manpower, recruitment, HR consultancy, training and domain support, our services are presented with scope and availability kept clear."
      />

      <section className="py-16 md:py-20 bg-primary">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.05}>
                <ServiceCard
                  title={service.title}
                  slug={service.slug}
                  tagline={service.tagline}
                  icon={service.icon}
                  technologies={service.technologies}
                >
                  {service.description}
                </ServiceCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DomainServices />

      <CTASection
        title="Not Sure Where to Start?"
        description="Discuss your project with our team. We'll help you identify the right capabilities for your specific business challenge."
        primaryLabel="Talk to an Expert"
        secondaryLabel="Explore Our Solutions"
      />
    </>
  );
}
