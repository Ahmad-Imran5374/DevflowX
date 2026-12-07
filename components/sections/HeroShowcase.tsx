import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { BrainCircuit, Code2, TrendingUp, type LucideIcon } from "lucide-react";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const f = (dur: number, delay = 0) => ({ "--dur": `${dur}s`, "--delay": `${delay}s` }) as CSSProperties;

const cards: { href: string; icon: LucideIcon; title: string; text: string; pos: string; dur: number; delay: number; enter: number }[] = [
  {
    href: "/services/custom-software-development",
    icon: Code2,
    title: "Custom Development",
    text: "Software & billing systems",
    pos: "sm:left-0 sm:top-2",
    dur: 7,
    delay: 0,
    enter: 700,
  },
  {
    href: "/services/digital-growth-seo",
    icon: TrendingUp,
    title: "Digital Growth",
    text: "SEO & online visibility",
    pos: "sm:right-0 sm:top-[38%]",
    dur: 8.5,
    delay: -2,
    enter: 820,
  },
  {
    href: "/services/ai-business-automation",
    icon: BrainCircuit,
    title: "AI Solutions",
    text: "Smarter business workflows",
    pos: "sm:bottom-4 sm:left-6",
    dur: 6.2,
    delay: -4,
    enter: 940,
  },
];

/** Decorative city skyline used inside the mock browser screen. */
function Skyline() {
  const towers = [
    [6, 62, 22], [30, 38, 26], [58, 74, 20], [80, 22, 30], [112, 50, 24], [138, 66, 22], [162, 34, 28],
  ];
  return (
    <svg viewBox="0 0 200 110" className="h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <linearGradient id="hs-tower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7c6cff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#1e2a5e" stopOpacity="0.95" />
        </linearGradient>
        <pattern id="hs-win" width="6" height="7" patternUnits="userSpaceOnUse">
          <rect x="1.5" y="1.5" width="2.5" height="3" fill="#cfd8ff" opacity="0.55" />
        </pattern>
      </defs>
      {towers.map(([x, top, w]) => (
        <g key={x}>
          <rect x={x} y={top} width={w} height={110 - top} fill="url(#hs-tower)" />
          <rect x={x} y={top} width={w} height={110 - top} fill="url(#hs-win)" />
        </g>
      ))}
    </svg>
  );
}

export function HeroShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-[600px] lg:max-w-none">
      {/* Slowly rotating orbital rings */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden items-center justify-center sm:flex">
        <div className="hero-spin absolute aspect-square w-[108%] rounded-full border border-dashed border-brand-electric/20" style={{ "--dur": "90s" } as CSSProperties} />
        <div className="hero-spin absolute aspect-square w-[86%] rounded-full border border-brand-violet/20 [animation-direction:reverse]" style={{ "--dur": "70s" } as CSSProperties} />
      </div>
      <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-brand-gradient opacity-25 blur-3xl" />

      <div className="relative sm:px-10 sm:py-16 lg:px-6">
        {/* Laptop */}
        <div style={d(300)} className="hero-pop">
          <div className="hero-float" style={f(9)}>
            <div className="hero-tilt">
              <div
                role="img"
                aria-label="Preview of a DevFlowX website on a laptop: Build Smarter. Grow Faster."
                className="rounded-t-2xl border border-white/15 bg-navy-800 p-2 shadow-[0_30px_80px_-20px_rgba(91,70,255,0.55)]"
              >
                <div className="@container relative aspect-[16/10] overflow-hidden rounded-lg bg-linear-to-br from-navy-950 via-navy-900 to-[#1a1450]">
                  <div className="flex items-center justify-between border-b border-white/10 px-[4cqw] py-[2.2cqw]">
                    <Image src="/images/devflowx-logo-dark.svg" alt="" width={520} height={120} className="h-[4.2cqw] w-auto" />
                    <div className="flex items-center gap-[2.4cqw]">
                      <span className="h-[0.9cqw] w-[5cqw] rounded-full bg-white/25" />
                      <span className="h-[0.9cqw] w-[5cqw] rounded-full bg-white/25" />
                      <span className="h-[0.9cqw] w-[5cqw] rounded-full bg-white/25" />
                      <span className="h-[3cqw] w-[9cqw] rounded-full bg-brand-gradient" />
                    </div>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 top-[11cqw]">
                    <div className="absolute inset-y-0 right-0 w-[58%] opacity-90">
                      <Skyline />
                    </div>
                    <div aria-hidden className="absolute inset-0 bg-linear-to-r from-navy-950 via-navy-950/70 to-transparent" />
                    <div className="relative flex h-full flex-col justify-center px-[5cqw]">
                      <span className="mb-[2cqw] h-[1.6cqw] w-[16cqw] rounded-full bg-brand-electric/30" />
                      <p className="font-display text-[7.4cqw] font-semibold leading-[1.05] text-white">
                        Build Smarter.
                        <br />
                        <span className="text-gradient">Grow Faster.</span>
                      </p>
                      <span className="mt-[3.5cqw] inline-flex w-fit items-center rounded-full bg-brand-gradient px-[3.4cqw] py-[1.4cqw] text-[2.6cqw] font-medium text-white">
                        Start Your Project
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Laptop base */}
              <div aria-hidden className="mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-2xl bg-linear-to-b from-slate-400/40 to-slate-600/20 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.7)]">
                <div className="mx-auto h-1 w-24 rounded-b-md bg-black/30" />
              </div>
            </div>
          </div>
        </div>

        {/* Service cards: floating around the laptop from sm up, a simple row on mobile */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 sm:mt-0 sm:contents">
          {cards.map(({ href, icon: Icon, title, text, pos, dur, delay, enter }) => (
            <div key={title} style={d(enter)} className={`hero-pop sm:absolute ${pos}`}>
              <div className="hero-float" style={f(dur, delay)}>
                <Link
                  href={href}
                  className="group flex items-center gap-3 rounded-2xl border border-white/15 bg-navy-900/75 px-3.5 py-2.5 shadow-[0_12px_40px_-12px_rgba(124,58,237,0.65)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brand-electric/60 hover:shadow-[0_16px_48px_-10px_rgba(124,58,237,0.9)]"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-electric/15 text-brand-electric transition-transform group-hover:scale-110">
                    <Icon aria-hidden className="size-[18px]" />
                  </span>
                  <span className="text-sm leading-tight">
                    <span className="block font-semibold text-white">{title}</span>
                    <span className="block text-xs text-slate-400">{text}</span>
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
