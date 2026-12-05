import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processPhases } from "@/data/content";

export function ProcessSection() {
  return (
    <section aria-labelledby="process-title" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Our process"
          title={<span id="process-title">A clear path from first call to launch</span>}
          description="Every project follows the same transparent steps, so you always know what is happening and what comes next."
        />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-5">
          {processPhases.map((phase, i) => (
            <li key={phase.title} className="bg-navy-900">
              <Reveal delay={i * 0.06} className="h-full p-7">
                <span className="font-display text-sm text-brand-electric">{phase.step}</span>
                <h3 className="mt-3 font-display text-xl font-medium text-white">{phase.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{phase.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
