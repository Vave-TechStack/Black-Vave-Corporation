import { Reveal } from "@/components/ui/reveal";
import { ShieldCheck, Compass, Code2 } from "lucide-react";

const governancePillars = [
  {
    icon: Compass,
    title: "Clear Scope & Accountability",
    description:
      "Every engagement begins with written scope, realistic timelines, and explicit separation between advisory, delivery, and planned offerings.",
  },
  {
    icon: Code2,
    title: "Engineering Discipline",
    description:
      "Decisions are grounded in maintainable architecture, automated verification, and clean handover rather than short-term workarounds.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Operational Integrity",
    description:
      "Privacy, access control, and least-privilege practices are treated as foundational requirements from initial design onward.",
  },
];

export function LeadershipSection() {
  return (
    <section className="py-20 md:py-28 bg-primary" id="leadership">
      <div className="container-main">
        <Reveal>
          <div className="max-w-3xl mb-14">
            <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
              Leadership &amp; Governance
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text text-balance">
              Led by Discipline. Guided by Standards.
            </h2>
            <p className="mt-6 text-lg text-text-muted leading-relaxed">
              BLACK VAVE CORPORATION PRIVATE LIMITED operates with a focus on
              transparent client communication, rigorous engineering standards,
              and accountable delivery across all approved business domains.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {governancePillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.08}>
              <div className="h-full p-8 border border-border bg-secondary rounded-sm">
                <div className="w-12 h-12 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center mb-5">
                  <pillar.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-text mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
