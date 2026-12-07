import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, FileText, MessageCircle, Play, ShieldCheck, TrendingUp, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { HeroShowcase } from "@/components/sections/HeroShowcase";
import { quoteHref, siteConfig } from "@/lib/site";

/** Entrance delay (ms) for the CSS stagger animations. */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const trust = [
  { icon: Zap, title: "Fast & Mobile-Friendly", text: "Built for performance." },
  { icon: ShieldCheck, title: "Secure & Reliable", text: "Your data, handled with care." },
  { icon: TrendingUp, title: "Growth Focused", text: "Built to scale with you." },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy-950">
      <div aria-hidden className="hero-drift absolute -right-32 top-0 -z-10 size-160 rounded-full bg-brand-violet/20 blur-[140px]" />
      <div aria-hidden className="hero-drift absolute -left-40 top-1/2 -z-10 size-128 rounded-full bg-brand-blue/15 blur-[140px] [animation-direction:alternate-reverse]" />
      <div aria-hidden className="grid-fade absolute inset-0 -z-10" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-36 sm:px-8 sm:pt-44 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-28">
        <div>
          <p
            style={d(0)}
            className="hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur"
          >
            <span aria-hidden className="size-1.5 rounded-full bg-brand-electric" />
            Modern Websites • Smart Solutions • Real Growth
          </p>
          <h1
            id="hero-title"
            style={d(60)}
            className="hero-in-soft text-balance font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl"
          >
            Your business deserves more than <span className="text-gradient">just a website.</span>
          </h1>
          <p style={d(200)} className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            We design and develop high-performing websites, custom software and digital solutions that help businesses
            establish their online presence and grow with confidence.
          </p>
          <p style={d(280)} className="hero-in mt-3 max-w-xl text-sm text-slate-400">
            Including{" "}
            <Link
              href="/services/custom-software-development"
              className="font-medium text-brand-electric underline underline-offset-4 hover:text-white"
            >
              custom billing software
            </Link>{" "}
            that simplifies transactions and order management.
          </p>

          <div style={d(360)} className="hero-in mt-8 flex flex-wrap gap-3">
            <ButtonLink href={quoteHref} size="lg" arrow className="hover:scale-[1.03]">
              Start Your Project
            </ButtonLink>
            <ButtonLink href="/portfolio" variant="secondary" size="lg">
              <Play aria-hidden className="size-4 fill-current" />
              View Our Work
            </ButtonLink>
          </div>

          {(siteConfig.formUrl || siteConfig.whatsapp) && (
            <div style={d(440)} className="hero-in mt-6 grid max-w-xl gap-3 sm:grid-cols-2">
              {siteConfig.formUrl && (
                <a
                  href={siteConfig.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-14 items-center gap-3 rounded-2xl border border-brand-electric/40 bg-brand-blue/10 px-4 py-2.5 text-white transition-all hover:-translate-y-0.5 hover:border-brand-electric hover:bg-brand-blue/20"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/25 text-brand-electric">
                    <FileText aria-hidden className="size-4" />
                  </span>
                  <span className="flex-1 text-sm leading-tight">
                    <span className="block font-semibold">Submit Your Project Requirements</span>
                    <span className="block text-xs text-slate-300">Share your project details</span>
                  </span>
                  <ArrowUpRight aria-hidden className="size-4 shrink-0 text-slate-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
              {siteConfig.whatsapp && (
                <a
                  href={siteConfig.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-14 items-center gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-2.5 text-white transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-500/20"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/25 text-emerald-300">
                    <MessageCircle aria-hidden className="size-4" />
                  </span>
                  <span className="flex-1 text-sm leading-tight">
                    <span className="block font-semibold">Chat on WhatsApp</span>
                    <span className="block text-xs text-slate-300">{siteConfig.whatsapp.display}</span>
                  </span>
                  <ArrowUpRight aria-hidden className="size-4 shrink-0 text-slate-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
            </div>
          )}

          <ul style={d(520)} className="hero-in mt-9 grid max-w-2xl gap-5 border-t border-white/10 pt-6 sm:grid-cols-3 sm:gap-0">
            {trust.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className={`flex items-start gap-3 ${i > 0 ? "sm:border-l sm:border-white/10 sm:pl-5" : "sm:pr-5"}`}>
                <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-electric" />
                <span className="text-sm leading-snug">
                  <span className="block font-semibold text-white">{title}</span>
                  <span className="block text-slate-400">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <HeroShowcase />
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-5 hidden justify-center lg:flex">
        <span className="flex h-9 w-[22px] justify-center rounded-full border border-white/25 pt-2">
          <span className="hero-wheel block h-1.5 w-0.5 rounded-full bg-white/70" />
        </span>
      </div>
    </section>
  );
}
