import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { valueProps } from "@/data/content";

export function TrustSection() {
  return (
    <section aria-labelledby="trust-title" className="border-y border-line bg-navy-900/40 py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <SectionHeading
          eyebrow="Websites that work for you"
          title={<span id="trust-title">Websites That Attract Customers and Grow Your Business.</span>}
          description="We create attractive, user-friendly and high-performing websites that help businesses build credibility, reach more customers and grow online."
        />
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
          {valueProps.map((v, i) => (
            <li key={v.title} className="bg-navy-900">
              <Reveal delay={i * 0.05} className="h-full p-7">
                <h3 className="font-display text-xl font-medium text-white">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.description}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
