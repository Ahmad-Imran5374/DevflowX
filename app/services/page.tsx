import type { Metadata } from "next";
import { ConsultationCTA } from "@/components/sections/ConsultationCTA";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Web Development, Software, E-commerce, AI & SEO Services",
  description:
    "Website design and development, e-commerce, custom software, AI and business automation, and technical SEO for small businesses, startups and established companies.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Digital services built to <span className="text-gradient">grow your business</span>
          </>
        }
        description="Five focused services, explained in plain language and delivered by a team that cares about your results."
      />
      <section className="pb-12">
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <ServiceCard service={s} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <ConsultationCTA />
    </>
  );
}
