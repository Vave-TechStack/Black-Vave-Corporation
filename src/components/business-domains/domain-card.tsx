import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/ui/icon-map";
import type { BusinessDomain } from "@/data/business-domains";

interface DomainCardProps {
  domain: BusinessDomain;
}

function statusClass(status: BusinessDomain["status"]): string {
  if (status === "Enquiries welcome") return "text-success";
  if (status === "Planned offering") return "text-accent";
  return "text-text-muted";
}

export function DomainCard({ domain }: DomainCardProps) {
  return (
    <Link
      href={`/business-domains/${domain.slug}`}
      className="group block h-full"
    >
      <article className="h-full flex flex-col p-8 border border-border bg-secondary rounded-sm hover:border-accent/40 transition-colors duration-300">
        <div className="flex items-start justify-between mb-6">
          <div className="w-12 h-12 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/15 transition-colors duration-300">
            <ServiceIcon name={domain.icon} className="w-6 h-6 text-accent" />
          </div>
          <ArrowUpRight className="w-5 h-5 text-text-dim group-hover:text-accent transition-colors duration-300 shrink-0" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-text-dim mb-2">
          {domain.category}
        </p>
        <h2 className="text-xl font-heading font-semibold text-text mb-3 group-hover:text-accent transition-colors duration-300">
          {domain.title}
        </h2>
        <p className="text-sm text-text-muted leading-relaxed flex-grow">
          {domain.shortDescription}
        </p>

        <div className="mt-6 pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
          <span className={`text-xs font-medium ${statusClass(domain.status)}`}>
            {domain.status}
          </span>
          <span className="text-xs text-text-dim">
            {domain.products.length + domain.services.length} offerings
          </span>
        </div>
      </article>
    </Link>
  );
}
