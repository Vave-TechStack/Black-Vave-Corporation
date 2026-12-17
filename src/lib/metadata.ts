import type { Metadata } from "next";

const SITE_NAME = "BLACK VAVE CORPORATION PRIVATE LIMITED";
const SITE_URL = "https://www.blackvave.com";

export const defaultMetadata: Metadata = {
  title: {
    default: `${SITE_NAME} — Multi-Domain Products, Services & Technology Solutions`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "BLACK VAVE CORPORATION is a multi-domain product and service company providing customer technology solutions and services across technology, HR, education, finance, agriculture, automobile, media, healthcare and food-domain services.",
  keywords: [
    "BLACK VAVE",
    "business domains",
    "multi-domain services",
    "software engineering",
    "HR and workforce services",
    "education and training",
    "business finance support",
    "AgriTech",
    "automobile services",
    "media and marketing",
    "healthcare technology",
    "digital transformation",
    "automation",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Multi-Domain Products, Services & Technology Solutions`,
    description:
      "BLACK VAVE CORPORATION is a multi-domain product and service company providing customer technology solutions and services across technology, HR, education, finance, agriculture, automobile, media, healthcare and food-domain services.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Multi-Domain Products, Services & Technology Solutions`,
    description:
      "BLACK VAVE CORPORATION delivers customer technology solutions and multi-domain services with clear availability status.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/BVC Logo.png`,
  description:
    "BLACK VAVE CORPORATION is a multi-domain product and service company delivering customer software and technology solutions alongside workforce, training, finance-support, agriculture, automobile, media, healthcare and food-domain services.",
  sameAs: [] as string[],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    availableLanguage: ["English"],
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/insights?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

/** Shared breadcrumb structured data for statically generated pages. */
export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE_URL;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? siteUrl : `${siteUrl}${item.path}`,
    })),
  };
}
