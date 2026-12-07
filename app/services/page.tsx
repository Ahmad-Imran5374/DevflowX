import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ConsultationCTA } from "@/components/sections/ConsultationCTA";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/data/services";

export const metadata: Metadata = pageMetadata({
  title: 'Web, E-commerce, Software, AI & SEO Services',
  description:
    'Website design and development, e-commerce, custom software, AI and business automation, and technical SEO for small businesses, startups and established companies.',
  path: '/services',
});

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
          <h2 className="sr-only">All services</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {services.map((s, i) => (
              <li
                key={s.slug}
                className={`lg:col-span-2 ${i === services.length - 1 ? "sm:col-span-2" : ""} ${i >= 3 ? "lg:col-span-3" : ""}`}
              >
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
