import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  businessDomains,
  getBusinessDomain,
} from "@/data/business-domains";
import { buildBreadcrumbSchema } from "@/lib/metadata";
import { DomainHero } from "@/components/business-domains/domain-hero";
import {
  DomainOverview,
  DomainOfferings,
  DomainUseCases,
  DomainRelated,
  DomainScopeNote,
  DomainBusinessModel,
} from "@/components/business-domains/domain-sections";
import { DomainCTA } from "@/components/business-domains/domain-cta";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return businessDomains.map((domain) => ({ slug: domain.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const domain = getBusinessDomain(slug);
  if (!domain) return {};

  const canonical = `/business-domains/${domain.slug}`;

  return {
    title: domain.seoTitle,
    description: domain.seoDescription,
    alternates: { canonical },
    openGraph: {
      title: domain.seoTitle,
      description: domain.seoDescription,
      type: "website",
      url: canonical,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${domain.title} — BLACK VAVE CORPORATION`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: domain.seoTitle,
      description: domain.seoDescription,
      images: ["/og-image.png"],
    },
  };
}

export default async function BusinessDomainDetailPage({ params }: Props) {
  const { slug } = await params;
  const domain = getBusinessDomain(slug);
  if (!domain) notFound();

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Business Domains", path: "/business-domains" },
    { name: domain.title, path: `/business-domains/${domain.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <DomainHero domain={domain} />
      <DomainScopeNote domain={domain} />
      <DomainBusinessModel domain={domain} />
      <DomainOverview domain={domain} />
      <DomainOfferings domain={domain} kind="products" />
      <DomainOfferings domain={domain} kind="services" />
      <DomainUseCases domain={domain} />
      <DomainRelated domain={domain} />
      <DomainCTA domain={domain} />
    </>
  );
}
