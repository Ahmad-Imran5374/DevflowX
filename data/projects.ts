import type { Project, ProjectCategory } from "@/types";

/**
 * Project content is drawn from the delivered work described in the owner's résumés.
 * - Add real screenshots at `image` (e.g. "/images/projects/codexa-leads.png") to replace the generated artwork.
 * - Add measured business results to `caseStudy.results` only once confirmed with the client.
 * - Confirm you are permitted to showcase each project (client/employer work) before publishing.
 */

export const projects: Project[] = [
  {
    slug: "zavaro",
    title: "Zavaro",
    tagline: "Premium fashion e-commerce platform",
    category: "E-commerce",
    summary:
      "A full-stack e-commerce platform for a fashion brand with live order and inventory updates, dual payment options and SEO-focused rendering.",
    highlights: [
      "Real-time order tracking and inventory via Socket.io",
      "Media stored on Cloudflare R2",
      "Lemon Squeezy payments plus Cash on Delivery",
      "Self-managed Linux server deployment with a custom domain",
    ],
    technologies: ["Next.js", "Node.js", "Socket.io", "Cloudflare R2", "Lemon Squeezy", "Linux"],
    serviceSlugs: ["ecommerce-solutions", "website-design-development"],
    accent: "violet",
    featured: true,
    image: "/images/projects/zavaro.png",
    caseStudy: {
      challenge:
        "A premium fashion brand needed a store that feels fast, shows live stock and orders, supports local payment preferences and ranks in search.",
      solution:
        "A server-rendered Next.js storefront with real-time updates, dual payment methods and media on Cloudflare R2, deployed on a self-managed server.",
      implementation: [
        "Built multi-collection catalogues with server-side rendering for SEO.",
        "Used Socket.io for live order and inventory updates.",
        "Integrated Lemon Squeezy with webhook handling, plus Cash on Delivery.",
        "Deployed over SSH on a self-managed Linux server with a custom domain.",
      ],
      results: [
        "Live storefront with real-time order and inventory updates.",
        "Two payment methods supported in a single checkout flow.",
      ],
    },
  },
  {
    slug: "ai-coach-chatbot",
    title: "AI Coach Chatbot",
    tagline: "Conversational, context-aware guidance in a mobile app",
    category: "AI & LLM",
    summary:
      "A rebuilt AI coaching chatbot for a mobile app delivering conversational, context-aware guidance using LLM APIs.",
    highlights: ["LLM-powered conversational guidance", "Context-aware responses", "Mobile-first delivery"],
    technologies: ["LLM APIs", "Node.js", "TypeScript"],
    serviceSlugs: ["ai-business-automation"],
    accent: "indigo",
    status: "Client details confidential",
  },
  {
    slug: "sudduth-reality",
    title: "SudduthReality",
    tagline: "Real-estate listing and management platform",
    category: "Web Applications",
    summary:
      "A real-estate listing and management platform with search and filtering, modelled on leading property portals.",
    highlights: ["Listing management", "Search and filtering", "Relational data models and search APIs"],
    technologies: ["Node.js", "REST APIs", "Relational databases"],
    serviceSlugs: ["custom-software-development"],
    featured: true,
    image: "/images/projects/sudduth-reality.png",
    accent: "blue",
  },
  {
    slug: "dentment",
    title: "Dentment",
    tagline: "Professional network for dental mentors and students",
    category: "Business Software",
    summary:
      "A professional networking platform connecting dental mentors, students and practitioners, with secure authentication and role-based access.",
    highlights: ["Role-based authorisation", "Secure authentication", "Mentor / student / practitioner matching"],
    technologies: ["React", "Node.js", "MongoDB", "JWT"],
    serviceSlugs: ["custom-software-development"],
    featured: true,
    image: "/images/projects/dentment.png",
    links: [{ href: "https://dev.dent-ment.com", label: "View dev site" }],
    accent: "violet",
  },
];

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Business Software",
  "AI & LLM",
  "Web Applications",
  "E-commerce",
  "Healthcare",
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = () => projects.filter((p) => p.featured);
export const caseStudyProjects = () => projects.filter((p) => p.caseStudy);
export const projectsForService = (slugs: string[]) =>
  slugs.map((s) => getProject(s)).filter((p): p is Project => Boolean(p));
