/**
 * Central site configuration. Everything business-specific that you may want to
 * change (booking link, contact email, socials) lives here or in environment
 * variables, never hard-coded in components.
 */
const clean = (v: string | undefined) => (v ?? "").trim();

/** International WhatsApp number (must start with "+" or "00"). Returns null when unset or malformed. */
function parseWhatsapp(raw: string) {
  if (!raw) return null;
  const international = raw.startsWith("+") || raw.startsWith("00");
  const digits = raw.replace(/\D/g, "").replace(/^00/, "");
  if (!international || !/^\d{8,15}$/.test(digits)) {
    console.warn("[config] WHATSAPP_NUMBER is not in international format (e.g. +14155550123) and was ignored.");
    return null;
  }
  return { display: raw.startsWith("+") ? raw : `+${digits}`, tel: `+${digits}`, url: `https://wa.me/${digits}` };
}

/** Business address, lines separated by "|". The map link is only built from a supplied address. */
function parseAddress(raw: string) {
  const lines = raw.split("|").map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) return null;
  return {
    lines,
    mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lines.join(", "))}`,
  };
}

/** Accepts only public Google Form links over https, never a Google Sheet. */
function parseFormUrl(raw: string) {
  try {
    const url = new URL(raw);
    const okHost = ["docs.google.com", "forms.gle", "forms.google.com"].includes(url.hostname);
    if (url.protocol === "https:" && okHost && !url.pathname.includes("/spreadsheets")) return url.toString();
  } catch {}
  if (raw) console.warn("[config] GOOGLE_FORM_URL must be a public https Google Form link and was ignored.");
  return "";
}

export const siteConfig = {
  name: "DevFlowX Solutions",
  /** Short brand name used in page-title suffixes and as an alternate name. */
  shortName: "DevFlowX",
  tagline: "Build Smarter. Grow Faster.",
  description:
    "DevFlowX Solutions designs and develops high-performing websites, custom software and digital solutions that help businesses establish their online presence, streamline operations and grow with confidence.",
  /** Default <title> for the home page and social cards (keyword-rich, under ~60 chars). */
  seoTitle: "DevFlowX Solutions | Websites, Software & Digital Growth",
  keywords: [
    "DevFlowX",
    "DevFlowX Solutions",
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
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "/contact?intent=consultation",
  /** Optional public email shown in the footer/contact page. Leave unset to hide. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  /** Public business address (BUSINESS_ADDRESS, lines separated by "|"). Hidden when unset. */
  address: parseAddress(clean(process.env.BUSINESS_ADDRESS || process.env.NEXT_PUBLIC_BUSINESS_ADDRESS)),
  /** Public Google Form for project requirements (GOOGLE_FORM_URL). The related CTA is hidden when unset. */
  formUrl: parseFormUrl(
    clean(process.env.GOOGLE_FORM_URL || process.env.NEXT_PUBLIC_GOOGLE_FORM_URL || process.env.NEXT_PUBLIC_FORM_URL),
  ),
  /** WhatsApp number in international format (WHATSAPP_NUMBER). WhatsApp links are hidden when unset. */
  whatsapp: parseWhatsapp(clean(process.env.WHATSAPP_NUMBER || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)),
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
