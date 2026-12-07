import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { CalendarCheck, Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { CalendlyEmbed, canEmbedBooking } from "@/components/ui/CalendlyEmbed";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { RequirementsButton } from "@/components/ui/RequirementsButton";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: 'Contact Us: Start Your Project',
  description:
    'Tell DevFlowX Solutions about your business requirements or book a free consultation for a website, software or automation project.',
  path: '/contact',
});

export default function ContactPage() {
  const serviceOptions = services.map(({ slug, title }) => ({ slug, title }));
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build <span className="text-gradient">what&apos;s next</span>
          </>
        }
        description="Share a few details about your project. We read every inquiry and reply by email."
      />
      <section className="pb-24">
        <Container className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <noscript>
            <p className="surface rounded-3xl p-7 text-slate-200">
              The inquiry form needs JavaScript.
              {siteConfig.whatsapp && (
                <>
                  {" "}
                  Please message us on{" "}
                  <a href={siteConfig.whatsapp.url} className="text-brand-electric underline">
                    WhatsApp
                  </a>
                  {siteConfig.formUrl ? " or " : "."}
                </>
              )}
              {siteConfig.formUrl && (
                <>
                  {siteConfig.whatsapp ? "use our " : " Please use our "}
                  <a href={siteConfig.formUrl} className="text-brand-electric underline">
                    project requirements form
                  </a>
                  .
                </>
              )}
            </p>
          </noscript>
          {/* useSearchParams (service/intent presets) requires a Suspense boundary */}
          <Suspense fallback={<div className="surface h-[34rem] animate-pulse rounded-3xl" aria-hidden />}>
            <ContactForm services={serviceOptions} />
          </Suspense>

          <aside className="space-y-5" aria-label="Other ways to reach us">
            <div id="consultation" className="surface rounded-3xl p-7">
              <CalendarCheck aria-hidden className="size-7 text-brand-electric" />
              <h2 className="mt-4 font-display text-2xl text-white">Prefer to talk?</h2>
              <p className="mt-2 text-muted">Book a free consultation call to discuss your goals.</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <ButtonLink href={siteConfig.bookingUrl} arrow>
                  Book a Free Consultation
                </ButtonLink>
                <RequirementsButton />
              </div>
            </div>
            {siteConfig.whatsapp && (
              <div className="surface rounded-3xl p-7">
                <MessageCircle aria-hidden className="size-7 text-emerald-400" />
                <h2 className="mt-4 font-display text-2xl text-white">WhatsApp us</h2>
                <p className="mt-2 text-muted">Message or call us for a quick answer.</p>
                <a
                  href={`tel:${siteConfig.whatsapp.tel}`}
                  className="mt-3 inline-block text-lg font-medium text-white hover:text-brand-electric"
                >
                  {siteConfig.whatsapp.display}
                </a>
                <ButtonLink href={siteConfig.whatsapp.url} variant="secondary" className="mt-4 w-full sm:w-auto lg:w-full xl:w-auto">
                  <MessageCircle aria-hidden className="size-4 text-emerald-400" />
                  Chat on WhatsApp
                </ButtonLink>
              </div>
            )}
            {siteConfig.contactEmail && (
              <div className="surface rounded-3xl p-7">
                <Mail aria-hidden className="size-7 text-brand-lilac" />
                <h2 className="mt-4 font-display text-2xl text-white">Email us</h2>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="mt-2 inline-block break-all text-brand-electric hover:text-white"
                >
                  {siteConfig.contactEmail}
                </a>
              </div>
            )}
            {siteConfig.address && (
              <div className="surface rounded-3xl p-7">
                <MapPin aria-hidden className="size-7 text-brand-electric" />
                <h2 className="mt-4 font-display text-2xl text-white">Our office</h2>
                <address className="mt-2 not-italic leading-relaxed text-muted">
                  {siteConfig.address.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <a
                  href={siteConfig.address.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm text-brand-electric hover:text-white"
                >
                  View on map
                </a>
              </div>
            )}
            <div className="surface rounded-3xl p-7">
              <Clock aria-hidden className="size-7 text-brand-electric" />
              <h2 className="mt-4 font-display text-2xl text-white">What happens next</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted marker:text-brand-electric">
                <li>We review your inquiry.</li>
                <li>We reply by email with questions or next steps.</li>
                <li>We agree scope and a plan together.</li>
              </ol>
            </div>
          </aside>
        </Container>
      </section>

      {canEmbedBooking() && (
        <section aria-labelledby="schedule-title" className="pb-24">
          <Container>
            <div className="mb-8 max-w-2xl">
              <h2 id="schedule-title" className="font-display text-3xl font-medium text-white sm:text-4xl">
                Schedule a consultation
              </h2>
              <p className="mt-3 text-muted">Pick a time that suits you. We will discuss your goals and the best way forward.</p>
            </div>
            <CalendlyEmbed />
          </Container>
        </section>
      )}
    </>
  );
}
