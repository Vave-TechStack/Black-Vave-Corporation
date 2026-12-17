import type { BusinessDomain } from "./types";
import { technologySoftware } from "./technology-software";
import { hrWorkforce } from "./hr-workforce";
import { educationTraining } from "./education-training";
import { finance } from "./finance";
import { agriculture } from "./agriculture";
import { automobileSpareParts } from "./automobile-spare-parts";
import { mediaMarketing } from "./media-marketing";
import { healthcare } from "./healthcare";

export type {
  BusinessDomain,
  DomainAvailability,
  DomainBusinessModelItem,
  DomainOffering,
  DomainStatus,
  DomainUseCase,
} from "./types";

export const businessDomains: BusinessDomain[] = [
  technologySoftware,
  hrWorkforce,
  educationTraining,
  finance,
  agriculture,
  automobileSpareParts,
  mediaMarketing,
  healthcare,
];

/** Shared by the contact form and API so both accept the same approved options. */
export const businessDomainOptions: string[] = businessDomains.map(
  (domain) => domain.title
);

export function getBusinessDomain(slug: string): BusinessDomain | undefined {
  return businessDomains.find((domain) => domain.slug === slug);
}
