import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { Service } from "@/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-line bg-gradient-to-b from-navy-800/70 to-navy-900/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-electric/50">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-[0_8px_24px_-8px_rgba(91,140,255,0.8)]">
        <ServiceIcon name={service.icon} />
      </span>
      <h3 className="mt-6 font-display text-2xl font-medium text-white">
        <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {service.title}
        </Link>
      </h3>
      {service.headline && <p className="mt-3 text-balance text-lg font-medium leading-snug text-slate-100">{service.headline}</p>}
      <p className="mt-3 leading-relaxed text-muted">{service.summary}</p>
      <ul className="mt-4 flex-1 space-y-1.5 text-sm text-slate-400">
        {service.deliverables.slice(0, 3).map((d) => (
          <li key={d} className="flex gap-2">
            <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-brand-electric" />
            {d}
          </li>
        ))}
      </ul>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-electric">
        Explore this service
        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </article>
  );
}
