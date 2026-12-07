import type { FAQ, ProcessStep, Testimonial } from "@/types";

export const processPhases: {
  step: string;
  title: string;
  description: string;
}[] = [
  { step: "01", title: "Discover", description: "We learn about your business, customers and goals so we build the right thing." },
  { step: "02", title: "Plan", description: "We agree scope, timeline and priorities in a clear, phased plan." },
  { step: "03", title: "Design", description: "We shape the structure and look of the product and review it with you." },
  { step: "04", title: "Develop", description: "We build in short cycles, with working software you can see along the way." },
  { step: "05", title: "Launch & Support", description: "We release carefully, then stay on to fix, measure and improve." },
];

export const whyChoose: { title: string; description: string }[] = [
  {
    title: "Business-focused approach",
    description: "We start from your goals, such as more inquiries, less manual work or faster sales, not from technology.",
  },
  {
    title: "Tailored solutions",
    description: "Every project is shaped around your business instead of forced into a generic template.",
  },
  {
    title: "Modern technologies",
    description: "We build with proven tools like Next.js, React, Node.js and PostgreSQL that your business can rely on.",
  },
  {
    title: "Performance and scalability",
    description: "Fast pages and sound architecture, so your product keeps working as your customer base grows.",
  },
  {
    title: "Long-term support",
    description: "We stay available after launch for fixes, improvements and new features.",
  },
];

export const valueProps: { title: string; description: string }[] = [
  { title: "Quality", description: "Careful design and dependable build quality, reviewed with you before launch." },
  { title: "Performance", description: "Fast, mobile-friendly experiences that keep visitors engaged." },
  { title: "Scalability", description: "Foundations that grow with your customers and your team." },
  { title: "Business outcomes", description: "Every decision ties back to inquiries, efficiency or revenue." },
];

/**
 * Only add genuine, approved client testimonials here.
 * The homepage shows a clearly marked placeholder while this list is empty.
 */
export const testimonials: Testimonial[] = [];

export const homeFaqs: FAQ[] = [
  {
    question: "What kinds of projects does DevFlowX Solutions take on?",
    answer:
      "Business websites, e-commerce stores, custom software and SaaS, AI and workflow automation, and technical SEO. If you are unsure which fits, book a consultation and we will help you scope it.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "It depends on scope. After a short discovery we give you a phased plan with a realistic timeline, and you see working software throughout rather than only at the end.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Every project is different. Use the quote form with your goals and budget range and we will respond with a scoped proposal.",
  },
  {
    question: "Do you work with international clients and time zones?",
    answer:
      "Yes. We work remotely with clients internationally, including North America, the UK and Europe, and schedule calls around your time zone.",
  },
  {
    question: "Can you add AI to an existing product?",
    answer:
      "Often, yes. We start with one focused, high-value feature, integrate it safely and measure it before expanding.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We offer ongoing support and iteration so the product keeps improving with real usage.",
  },
];

export const aboutValues: { title: string; description: string }[] = [
  { title: "Outcome-driven", description: "Every feature should serve a clear business goal." },
  { title: "Customer-first", description: "Clarity, speed and accessibility come before cleverness." },
  { title: "Lean and honest", description: "Right-sized tech, clear trade-offs and no inflated promises." },
  { title: "Safe by design", description: "Security, reliability and human oversight are built in, not bolted on." },
];

export const expertise: { area: string; items: string[] }[] = [
  { area: "AI & automation", items: ["OpenAI", "OpenRouter", "DeepSeek", "RAG", "Structured outputs", "AI agents", "Vapi voice"] },
  { area: "Front end", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native"] },
  { area: "Back end", items: ["Node.js", "Express", "Nest.js", "REST & webhooks", "BullMQ", "Socket.io"] },
  { area: "Data & infra", items: ["PostgreSQL", "MongoDB", "Prisma", "Redis", "Docker", "AWS S3", "Cloudflare R2"] },
];

export const homeProcessSteps: ProcessStep[] = processPhases.map((p) => ({
  title: p.title,
  description: p.description,
}));
