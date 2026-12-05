/**
 * Central site configuration. Everything business-specific that you may want to
 * change (booking link, contact email, socials) lives here or in environment
 * variables, never hard-coded in components.
 */
export const siteConfig = {
  name: "DevFlowX",
  tagline: "Build Smarter. Grow Faster.",
  description:
    "We design and develop high-performing websites, custom software and digital solutions that help businesses establish their online presence, streamline operations and grow with confidence.",
  /** Default <title> for the home page and social cards (keyword-rich, under ~60 chars). */
  seoTitle: "DevFlowX | Web Development, Software & Digital Growth Agency",
  keywords: [
    "DevFlowX",
    "web development agency",
    "website design and development",
    "custom software development",
    "e-commerce development",
    "business automation",
    "AI integration services",
    "technical SEO",
    "SaaS development",
    "Brampton Ontario software company",
    "Canada software development",
  ],
  // Canonical origin is https://www.devflowx.com (apex redirects to www). Production falls back to it if the env var is unset.
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NODE_ENV === "production" ? "https://www.devflowx.com" : "http://localhost:3000")
  ).replace(/\/$/, ""),
  /** Calendly / Cal.com / any scheduling URL. Falls back to the contact form. */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "/contact?intent=consultation",
  /** Optional public email shown in the footer/contact page. Leave unset to hide. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  /** Office address shown in the footer and on the contact page. */
  address: {
    lines: ["Unit 1, 56 Chesterwood Crescent", "Brampton, ON L6Y 0Z4", "Canada"],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=56+Chesterwood+Crescent+Brampton+ON+L6Y+0Z4",
  },
  /** Google Form where prospects can leave their project details. */
  formUrl:
    process.env.NEXT_PUBLIC_FORM_URL ??
    "https://docs.google.com/forms/d/e/1FAIpQLSeFIeZ9AdhQZgp1sPPkhjOrQqFqEttm-LK6BrWVpv8DajS0Tg/viewform",
  /** WhatsApp / phone number shown on the contact page and footer. */
  whatsapp: {
    display: "+1 (437) 351-1527",
    tel: "+14373511527",
    url: "https://wa.me/14373511527",
  },
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
    github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
  },
} as const;

export const quoteHref = "/contact?intent=quote";

export const mainNav = [
  { label: "Our Work", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = [
  { label: "Home", href: "/" },
  ...mainNav,
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
] as const;

export function isExternal(href: string) {
  return /^https?:\/\//i.test(href);
}
