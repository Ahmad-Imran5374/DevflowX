import { FileText, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { services } from "@/data/services";
import { quoteHref, siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy-950">
      <div aria-hidden className="absolute -right-32 top-0 -z-10 size-160 rounded-full bg-brand-violet/15 blur-[140px]" />
      <div aria-hidden className="absolute -left-40 top-1/2 -z-10 size-128 rounded-full bg-brand-blue/15 blur-[140px]" />
      <div aria-hidden className="grid-fade absolute inset-0 -z-10" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-36 sm:px-8 sm:pt-44 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-28">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300">
            <span aria-hidden className="size-1.5 rounded-full bg-brand-electric" />
            Websites, software &amp; digital growth for modern businesses
          </p>
          <h1
            id="hero-title"
            className="font-display text-[2.6rem] font-medium leading-[1.06] tracking-tight text-white sm:text-6xl"
          >
            Your business deserves more than <span className="text-gradient">just a website.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            We design and develop high-performing websites, custom software and digital solutions that help businesses
            establish their online presence, streamline operations and grow with confidence.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={quoteHref} size="lg" arrow>
              Start Your Project
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary" size="lg">
              Explore Our Services
            </ButtonLink>
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
            <a
              href={siteConfig.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white"
            >
              <FileText aria-hidden className="size-4 text-brand-electric" />
              Quick project form
            </a>
            <a
              href={siteConfig.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white"
            >
              <MessageCircle aria-hidden className="size-4 text-emerald-400" />
              WhatsApp {siteConfig.whatsapp.display}
            </a>
          </p>
        </div>

        <div className="relative" aria-label="Our services at a glance">
          <div aria-hidden className="absolute inset-4 -z-10 rounded-[2rem] bg-brand-gradient opacity-20 blur-3xl" />
          <div className="rounded-[1.75rem] border border-white/10 bg-navy-900/80 p-3 shadow-2xl backdrop-blur">
            <div className="flex items-center gap-1.5 px-3 pb-3 pt-2" aria-hidden>
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="ml-3 text-xs text-slate-500">devflowx.com / what we build</span>
            </div>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <a
                    href={`/services/${s.slug}`}
                    className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-navy-800/60 px-4 py-3.5 transition-colors hover:border-brand-electric/40 hover:bg-navy-800"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-electric/15 text-brand-electric">
                      <ServiceIcon name={s.icon} className="size-5" />
                    </span>
                    <span className="text-sm font-medium text-white">{s.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
