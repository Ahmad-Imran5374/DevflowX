import Image from "next/image";
import { MonitorSmartphone } from "lucide-react";
import type { Project } from "@/types";

const accents: Record<Project["accent"], string> = {
  blue: "from-[#1d4ed8] via-[#0b1a4a] to-[#050816]",
  violet: "from-[#6d28d9] via-[#1a0f3d] to-[#050816]",
  indigo: "from-[#4338ca] via-[#0f1240] to-[#050816]",
  cyan: "from-[#0e7490] via-[#08203a] to-[#050816]",
};

/**
 * Project preview. Uses a real screenshot when `project.image` is set,
 * otherwise generated brand artwork so layouts are complete before screenshots exist.
 */
export function ProjectVisual({
  project,
  className = "",
  // Generous defaults so high-DPI screens get a sharp srcset candidate rather than an upscaled small one.
  sizes = "(min-width: 1024px) 66vw, 100vw",
}: {
  project: Pick<Project, "title" | "image" | "accent">;
  className?: string;
  sizes?: string;
}) {
  if (project.image) {
    return (
      <div className={`relative overflow-hidden bg-navy-950 ${className}`}>
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes={sizes}
          quality={95}
          className="object-contain"
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`${project.title} project artwork`}
      className={`relative overflow-hidden bg-gradient-to-br ${accents[project.accent]} ${className}`}
    >
      <div aria-hidden className="absolute -right-10 -top-10 size-64 rounded-full bg-brand-violet/30 blur-3xl" />
      <div aria-hidden className="absolute -bottom-16 left-1/4 size-64 rounded-full bg-brand-blue/30 blur-3xl" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "repeating-linear-gradient(115deg, transparent 0 28px, rgba(255,255,255,0.06) 28px 30px)",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
        <span aria-hidden className="flex size-12 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-brand-electric">
          <MonitorSmartphone className="size-6" />
        </span>
        <span className="font-display text-2xl font-medium text-white sm:text-3xl">{project.title}</span>
        <span className="text-xs text-slate-300">Walkthrough available on request</span>
      </div>
    </div>
  );
}
