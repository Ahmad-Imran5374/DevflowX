import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/data/services";

export function ServicesOverview() {
  return (
    <section aria-labelledby="services-title" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title={
            <span id="services-title">
              Everything your business needs to <span className="text-gradient">grow online</span>
            </span>
          }
          description="Five focused services that work on their own or together, explained in plain language and built around your goals."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => (
            <li key={s.slug} className={`lg:col-span-2 ${i === services.length - 1 ? "sm:col-span-2" : ""} ${i >= 3 ? "lg:col-span-3" : ""}`}>
              <Reveal delay={(i % 3) * 0.07} className="h-full">
                <ServiceCard service={s} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
