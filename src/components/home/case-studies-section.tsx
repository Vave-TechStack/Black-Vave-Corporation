import Link from "next/link";
import { ArrowUpRight, Layers, Workflow, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Container } from "@/components/ui/container";

const engagementFocusAreas = [
  {
    icon: Layers,
    eyebrow: "Architecture & Engineering",
    title: "Custom Software & Platform Modernization",
    description:
      "Designing maintainable web platforms, APIs, and cloud-ready systems tailored to defined operational requirements and handover standards.",
  },
  {
    icon: Workflow,
    eyebrow: "Automation & Operations",
    title: "Workflow & Process Automation",
    description:
      "Streamlining manual hand-offs, approvals, and data pipelines with structured validation, auditability, and measurable reliability.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Domain Delivery",
    title: "Sector-Aligned Digital Solutions",
    description:
      "Building practical tools across our eight approved business domains with explicit scope, accessibility, and security baselines.",
  },
];

export function CaseStudiesSection() {
  return (
    <section className="py-20 md:py-28 bg-secondary border-y border-border">
      <Container>
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">
                Delivery Focus
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text text-balance">
                Outcomes We Deliver
              </h2>
              <p className="mt-4 text-lg text-text-muted">
                Structured engineering engagements focused on clarity,
                maintainability, and measurable operational value. Client
                engagement summaries are published only with explicit client
                approval.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {engagementFocusAreas.map((area, index) => (
            <Reveal key={area.title} delay={index * 0.08}>
              <div className="group h-full flex flex-col p-8 border border-border bg-primary rounded-sm hover:border-accent/40 transition-colors duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <area.icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-xs font-mono text-accent uppercase tracking-widest">
                    {area.eyebrow}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-text mb-3">
                  {area.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed flex-grow">
                  {area.description}
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 mt-6 py-1 text-accent text-sm font-semibold hover:gap-3 transition-all"
                >
                  Discuss Your Project
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
