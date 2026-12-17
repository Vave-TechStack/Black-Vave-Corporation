import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { ServiceIcon } from "@/components/ui/icon-map";
import { getService } from "@/data/services";
import { getIndustry } from "@/data/industries";
import type {
  BusinessDomain,
  DomainAvailability,
  DomainOffering,
  DomainStatus,
} from "@/data/business-domains";

interface DomainSectionProps {
  domain: BusinessDomain;
}

type StatusValue = DomainStatus | DomainAvailability | undefined;

function statusClass(status: StatusValue): string {
  if (status === "Enquiries welcome" || status === "Currently available") {
    return "text-success";
  }
  if (
    status === "Planned offering" ||
    status === "Planned" ||
    status === "Under development"
  ) {
    return "text-accent";
  }
  return "text-text-dim";
}

export function DomainScopeNote({ domain }: DomainSectionProps) {
  return (
    <section className="py-10 md:py-12 bg-secondary border-b border-border">
      <div className="container-main">
        <div className="flex flex-col md:flex-row gap-5 md:items-start md:justify-between p-7 md:p-9 border border-accent/25 bg-accent/5 rounded-sm">
          <div>
            <p className="text-accent text-xs font-semibold uppercase tracking-[0.18em] mb-3">
              Scope &amp; Positioning
            </p>
            <p className="text-sm md:text-base text-text-muted leading-relaxed max-w-4xl">
              {domain.scopeNote}
            </p>
          </div>
          <span className="shrink-0 inline-flex items-center self-start px-3 py-1.5 text-xs font-medium text-accent border border-accent/30 rounded-full">
            {domain.status}
          </span>
        </div>
      </div>
    </section>
  );
}

export function DomainOverview({ domain }: DomainSectionProps) {
  return (
    <section id="overview" className="py-20 md:py-24 bg-primary scroll-mt-24">
      <div className="container-main">
        <SectionHeader
          eyebrow="Business Overview"
          title={`What ${domain.title} Covers`}
          className="mb-10"
        />
        <div className="max-w-4xl">
          <p className="text-base md:text-lg text-text-muted leading-relaxed">
            {domain.fullDescription}
          </p>
        </div>
      </div>
    </section>
  );
}

export function DomainBusinessModel({ domain }: DomainSectionProps) {
  if (!domain.businessModel || domain.businessModel.length === 0) return null;

  const copy = domain.presentation?.businessModel;

  return (
    <section
      id="business-model"
      className="py-20 md:py-24 bg-secondary border-y border-border scroll-mt-24"
    >
      <div className="container-main">
        <SectionHeader
          eyebrow="Business Model"
          title={copy?.title ?? "How Black Vave Delivers Technology"}
          description={
            copy?.description ??
            "Customer-delivered services, custom projects, consulting and dedicated teams are distinct from products or subscriptions owned by Black Vave. Status labels make that boundary explicit."
          }
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {domain.businessModel.map((model, index) => (
            <Reveal key={model.type} delay={index * 0.04}>
              <article className="h-full p-7 border border-border bg-primary rounded-sm hover:border-accent/40 transition-colors duration-300">
                <p
                  className={`text-xs font-semibold uppercase tracking-wider mb-3 ${statusClass(
                    model.status
                  )}`}
                >
                  {model.status}
                </p>
                <h3 className="text-lg font-heading font-semibold text-text mb-3">
                  {model.type}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {model.description}
                </p>
                {model.examples && model.examples.length > 0 && (
                  <ul className="mt-5 pt-5 border-t border-border space-y-2">
                    {model.examples.map((example) => (
                      <li
                        key={example}
                        className="flex items-start gap-2.5 text-sm text-text-muted"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-sm text-text-dim leading-relaxed">
          {copy?.note ??
            "Product and subscription descriptions are statements of intent only. No BVC-owned software product, live subscription service, pricing or customer result is claimed on this page."}
        </p>
      </div>
    </section>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;

  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-text mb-2.5">
        {title}
      </h4>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-sm text-text-muted leading-relaxed"
          >
            <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DetailChips({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;

  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-text mb-2.5">
        {title}
      </h4>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="px-3 py-1 text-xs text-text-muted border border-border rounded-full"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function hasDetailedContent(item: DomainOffering): boolean {
  return Boolean(
    item.whatItIs ||
      (item.whatWeProvide && item.whatWeProvide.length > 0) ||
      (item.targetCustomers && item.targetCustomers.length > 0) ||
      (item.problemsSolved && item.problemsSolved.length > 0) ||
      (item.features && item.features.length > 0) ||
      (item.deliverables && item.deliverables.length > 0) ||
      item.engagementModel ||
      item.relatedHref
  );
}

function OfferingCard({
  item,
  index,
  background,
}: {
  item: DomainOffering;
  index: number;
  background: string;
}) {
  const detailed = hasDetailedContent(item);
  const availability = item.availability ?? item.status;

  return (
    <Reveal delay={index * 0.04}>
      <article
        className={`group h-full flex flex-col p-7 sm:p-8 border border-border ${background} rounded-sm hover:border-accent/40 transition-colors duration-300`}
      >
        <div className="flex items-start gap-4 mb-5">
          <div className="w-12 h-12 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/15 transition-colors duration-300">
            <ServiceIcon name={item.icon} className="w-6 h-6 text-accent" />
          </div>
          <div className="min-w-0">
            <h3 className="text-xl font-heading font-semibold text-text group-hover:text-accent transition-colors duration-300">
              {item.title}
            </h3>
            {availability && (
              <p className={`mt-1 text-xs font-medium ${statusClass(availability)}`}>
                {availability}
              </p>
            )}
            {item.requirementsNote && (
              <p className="mt-1 text-xs leading-relaxed text-text-dim">
                {item.requirementsNote}
              </p>
            )}
          </div>
        </div>

        <p className="text-sm text-text-muted leading-relaxed">
          {item.description}
        </p>

        {detailed && (
          <div className="mt-6 pt-6 border-t border-border space-y-6">
            {item.whatItIs && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text mb-2.5">
                  What it is
                </h4>
                <p className="text-sm text-text-muted leading-relaxed">
                  {item.whatItIs}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <DetailList
                title="What Black Vave provides"
                items={item.whatWeProvide ?? []}
              />
              <DetailList
                title="Business problems solved"
                items={item.problemsSolved ?? []}
              />
            </div>

            <DetailChips
              title="Target customers"
              items={item.targetCustomers ?? []}
            />
            <DetailChips title="Key features" items={item.features ?? []} />
            <DetailList
              title="Key deliverables"
              items={item.deliverables ?? []}
            />

            {item.engagementModel && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text mb-2.5">
                  Engagement model
                </h4>
                <p className="text-sm text-text-muted leading-relaxed">
                  {item.engagementModel}
                </p>
              </div>
            )}

            {item.relatedHref && (
              <Link
                href={item.relatedHref}
                className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-light transition-colors duration-200"
              >
                {item.relatedLabel ?? "Related content"}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        )}
      </article>
    </Reveal>
  );
}

interface DomainOfferingsProps extends DomainSectionProps {
  kind: "products" | "services";
}

export function DomainOfferings({ domain, kind }: DomainOfferingsProps) {
  const isProducts = kind === "products";
  const items = isProducts ? domain.products : domain.services;

  if (items.length === 0) return null;

  const cardBackground = isProducts ? "bg-primary" : "bg-secondary";
  const copy = isProducts
    ? domain.presentation?.products
    : domain.presentation?.services;

  return (
    <section
      id={kind}
      className={`py-20 md:py-24 scroll-mt-24 ${
        isProducts ? "bg-secondary border-y border-border" : "bg-primary"
      }`}
    >
      <div className="container-main">
        <SectionHeader
          eyebrow={
            copy?.eyebrow ?? (isProducts ? "Products & Platforms" : "Services")
          }
          title={
            copy?.title ??
            (isProducts
              ? `${domain.title} Products & Platforms`
              : `${domain.title} Services`)
          }
          description={
            copy?.description ??
            (isProducts
              ? "Business offerings presented for enquiry. Availability and scope are confirmed per engagement."
              : "Support services delivered around the domain's products and platforms.")
          }
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item, index) => (
            <OfferingCard
              key={`${kind}-${item.title}`}
              item={item}
              index={index}
              background={cardBackground}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function DomainUseCases({ domain }: DomainSectionProps) {
  return (
    <section
      id="use-cases"
      className="py-20 md:py-24 bg-secondary border-y border-border scroll-mt-24"
    >
      <div className="container-main">
        <SectionHeader
          eyebrow="Use Cases"
          title={`Where ${domain.title} Fits`}
          description="Representative business situations where this domain may be relevant. Each engagement is scoped individually."
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {domain.useCases.map((useCase, index) => (
            <Reveal key={useCase.title} delay={index * 0.05}>
              <article className="h-full p-7 sm:p-8 border border-border bg-primary rounded-sm hover:border-accent/40 transition-colors duration-300">
                <div className="w-11 h-11 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center mb-5">
                  <ServiceIcon
                    name={useCase.icon}
                    className="w-5 h-5 text-accent"
                  />
                </div>
                <h3 className="text-lg font-heading font-semibold text-text mb-3">
                  {useCase.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {useCase.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

interface RelatedItem {
  title: string;
  slug: string;
}

function RelatedList({
  title,
  items,
  basePath,
}: {
  title: string;
  items: RelatedItem[];
  basePath: string;
}) {
  return (
    <div className="p-7 sm:p-8 border border-border bg-secondary rounded-sm">
      <h3 className="text-lg font-heading font-semibold text-text mb-5">
        {title}
      </h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.slug}>
            <Link
              href={`${basePath}/${item.slug}`}
              className="group inline-flex items-center justify-between gap-3 w-full py-2 -my-1 text-sm text-text-muted hover:text-accent transition-colors duration-200"
            >
              <span className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                {item.title}
              </span>
              <ArrowUpRight className="w-4 h-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DomainRelated({ domain }: DomainSectionProps) {
  const relatedServices = domain.relatedServices.flatMap((slug) => {
    const service = getService(slug);
    return service ? [{ title: service.title, slug: service.slug }] : [];
  });

  const relatedIndustries = domain.relatedIndustries.flatMap((slug) => {
    const industry = getIndustry(slug);
    return industry ? [{ title: industry.title, slug: industry.slug }] : [];
  });

  return (
    <section id="related" className="py-20 md:py-24 bg-primary scroll-mt-24">
      <div className="container-main">
        <SectionHeader
          eyebrow="Connected Content"
          title="Related Services & Industries"
          description="Existing pages remain the source of truth for delivery capabilities and sector technology. These links keep the site free of duplicate content."
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {relatedServices.length > 0 && (
            <RelatedList
              title="Services"
              items={relatedServices}
              basePath="/services"
            />
          )}
          {relatedIndustries.length > 0 && (
            <RelatedList
              title="Industries"
              items={relatedIndustries}
              basePath="/industries"
            />
          )}
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border-light text-text text-sm font-medium rounded-sm hover:border-accent hover:text-accent transition-colors duration-300"
          >
            Browse All Solutions
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/business-domains"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border-light text-text text-sm font-medium rounded-sm hover:border-accent hover:text-accent transition-colors duration-300"
          >
            View All Business Domains
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
