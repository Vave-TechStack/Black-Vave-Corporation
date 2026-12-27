import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { CTASection } from "@/components/cta-section";
import { Briefcase, BookUser, CircleUser } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join BLACK VAVE CORPORATION to help build what comes next. Share your experience level and we will keep you in mind for future opportunities.",
  alternates: { canonical: "/careers" },
};

const experienceLevels = [
  {
    value: "internship",
    label: "Internship",
    description: "0-1 years experience, students and recent graduates",
    icon: BookUser,
  },
  {
    value: "fresher",
    label: "Fresher",
    description: "1-2 years experience, early career starters",
    icon: CircleUser,
  },
  {
    value: "experienced",
    label: "Experienced",
    description: "3+ years experience, proven professionals",
    icon: Briefcase,
  },
];

export default function CareersPage() {
  return (
    < >
      <PageHero
        eyebrow="Careers"
        title="Build What Comes Next."
        description="
We are looking for people who care about quality, think rigorously and want to build technology that matters.
Join us in engineering the future of business.
"
      />

      <section className="py-16 md:py-20 bg-primary">
        <div className="container-main">
          <Reveal>
            <div className="max-w-3xl mb-14">
              <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
                Why BLACK VAVE
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-text text-balance mb-4">
                More Than a Job — a Place to Build
              </h2>
              <p className="text-lg text-text-muted leading-relaxed">
                We take on complex, meaningful problems and hold ourselves to a high standard of engineering.
                In return, we create an environment where great people can do their best work and grow.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="mb-8 max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-bold text-text">
                How to Apply
              </h2>
              <p className="mt-3 text-lg text-text-muted">
                Select your experience level below to email{" "}
                <a
                  href="mailto:careers@blackvave.com"
                  className="text-accent underline hover:text-accent-light"
                >
                  careers@blackvave.com
                </a>
                . Please include your resume/CV, area of interest, relevant
                projects or portfolio links, and your availability.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {experienceLevels.map((level, index) => (
                <Reveal key={level.value} delay={index * 0.08}>
                  <div
                    className="p-6 border border-border bg-secondary rounded-sm hover:border-accent/40 transition-colors duration-300"
                  >
                    <div className="w-12 h-12 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center mb-5">
                      {level.icon && <level.icon className="w-6 h-6 text-accent" />}
                    </div>
                    <h3 className="text-lg font-semibold text-text mb-2">
                      {level.label}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {level.description}
                    </p>
                    <a
                      href={"mailto:careers@blackvave.com?subject=Application: " + encodeURIComponent(level.label)}
                      className="mt-4 w-full px-6 py-3 bg-accent text-primary font-semibold rounded-sm hover:bg-accent-light transition-colors duration-300 text-center block"
                    >
                      Apply via Email ({level.label})
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <CTASection
            title="Do Not See the Right Opportunity?"
            description="We are always looking for exceptional people. Share your profile and we will keep you in mind for future opportunities."
            primaryLabel="Contact Us"
            primaryHref="/contact"
            secondaryLabel="Explore Our Culture"
            secondaryHref="/about"
          />
        </div>
      </section>
    </ >
  );
}