import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { TrustSection } from "@/components/sections/TrustSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { FAQSection } from "@/components/sections/FAQSection";
import { ConsultationCTA } from "@/components/sections/ConsultationCTA";
import { homeFaqs } from "@/data/content";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSection />
      <ServicesOverview />
      <WhyChoose />
      <FeaturedProjects />
      <ProcessSection />
      <FAQSection items={homeFaqs} />
      <ConsultationCTA />
    </>
  );
}
