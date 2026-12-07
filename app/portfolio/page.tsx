import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { ConsultationCTA } from "@/components/sections/ConsultationCTA";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = pageMetadata({
  title: 'Our Work: Websites, Software & E-commerce',
  description:
    'Selected websites, e-commerce, SaaS and AI projects designed and built by DevFlowX Solutions.',
  path: '/portfolio',
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Selected projects"
        description="Websites, online stores and business software we have designed and built. Filter by category to explore."
      />
      <section className="pb-12">
        <Container>
          <h2 className="sr-only">All projects</h2>
          <PortfolioGrid />
        </Container>
      </section>
      <ConsultationCTA />
    </>
  );
}
