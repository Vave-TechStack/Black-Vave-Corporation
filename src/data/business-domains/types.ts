export type DomainStatus =
  | "Enquiries welcome"
  | "Subject to confirmation"
  | "Planned offering";

export type DomainAvailability =
  | "Currently available"
  | "Under development"
  | "Planned";

/** A product, platform or capability listed under a business domain. */
export interface DomainOffering {
  icon: string;
  title: string;
  description: string;
  status?: DomainStatus;
  /** Detailed availability, used where a domain needs finer status labels. */
  availability?: DomainAvailability;
  /** Flags work that depends on registrations, permissions or operational setup. */
  requirementsNote?: string;
  whatItIs?: string;
  whatWeProvide?: string[];
  targetCustomers?: string[];
  problemsSolved?: string[];
  features?: string[];
  deliverables?: string[];
  engagementModel?: string;
  /** Internal link to the existing source-of-truth page. */
  relatedHref?: string;
  relatedLabel?: string;
}

export interface DomainBusinessModelItem {
  type: string;
  description: string;
  status: DomainAvailability | DomainStatus;
  examples?: string[];
}

export interface DomainUseCase {
  icon: string;
  title: string;
  description: string;
}

/**
 * A top-level approved business domain. Content is intentionally generic:
 * no clients, results, inventory, licences or operational claims are implied.
 */
export interface BusinessDomain {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  status: DomainStatus;
  /** Separates BVC-owned activity from technology built for clients. */
  scopeNote: string;
  /** Optional explicit business-model breakdown for detailed domains. */
  businessModel?: DomainBusinessModelItem[];
  /** Optional copy overrides so detailed domains describe their own model. */
  presentation?: {
    businessModel?: { title?: string; description?: string; note?: string };
    products?: { eyebrow?: string; title?: string; description?: string };
    services?: { eyebrow?: string; title?: string; description?: string };
  };
  products: DomainOffering[];
  services: DomainOffering[];
  useCases: DomainUseCase[];
  /** Slugs from /data/services that remain the source of truth for delivery capabilities. */
  relatedServices: string[];
  /** Slugs from /data/industries that remain the source of truth for sector technology content. */
  relatedIndustries: string[];
  /** Page title only — the root metadata template appends the company name. */
  seoTitle: string;
  seoDescription: string;
}
