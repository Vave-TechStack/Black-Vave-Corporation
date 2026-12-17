import { CTASection } from "@/components/cta-section";
import type { BusinessDomain } from "@/data/business-domains";

interface DomainCTAProps {
  domain: BusinessDomain;
}

export function DomainCTA({ domain }: DomainCTAProps) {
  return (
    <CTASection
      title={`Discuss ${domain.title} with Black Vave`}
      description={`Tell us what you need in ${domain.title.toLowerCase()}. We'll confirm scope, availability and the right next step before any commitment.`}
      primaryLabel={`Enquire About ${domain.title}`}
      primaryHref="/contact"
      secondaryLabel="View All Business Domains"
      secondaryHref="/business-domains"
    />
  );
}
