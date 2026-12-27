import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { AboutPage as ApproachSection } from "@/components/about/approach";
import { MissionVision } from "@/components/about/mission-vision";
import { BusinessModelOverview } from "@/components/about/business-model";
import { LeadershipSection } from "@/components/about/leadership";
import { CTASection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "BLACK VAVE CORPORATION is a multi-domain product and service company. Learn how customer services, customer-built technology and BVC product concepts are separated across eight approved business domains.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About BLACK VAVE"
        title="Multi-Domain by Design. Built for Scale."
        description="BLACK VAVE CORPORATION works across eight approved business domains — combining customer-delivered services with technology built for customers and BVC product concepts. Scope and availability are stated explicitly, so planned offerings are never presented as live operations."
      />
      <ApproachSection />
      <BusinessModelOverview />
      <MissionVision />
      <LeadershipSection />
      <CTASection
        title="Work With a Technology Partner."
        description="Let's discuss how BLACK VAVE can help your organization build, modernize and scale its digital systems."
        primaryLabel="Talk to Our Experts"
      />
    </>
  );
}
