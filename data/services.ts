import type { ProcessStep, Service } from "@/types";

const standardProcess = (build: string): ProcessStep[] => [
  {
    title: "Discovery",
    description:
      "We align on goals, users and constraints, then agree what success looks like before any code is written.",
  },
  {
    title: "Architecture & design",
    description:
      "Data model, system architecture and key user flows are designed and reviewed with you.",
  },
  {
    title: "Build",
    description: build,
  },
  {
    title: "Launch & hardening",
    description:
      "Testing, security review, monitoring and a controlled release so go-live is uneventful.",
  },
  {
    title: "Support & iteration",
    description:
      "We stay on to fix, measure and improve, guided by real usage rather than assumptions.",
  },
];

export const services: Service[] = [
  {
    slug: "website-design-development",
    title: "Website Design & Development",
    shortTitle: "Websites",
    headline: "Websites That Attract Customers and Grow Your Business.",
    summary:
      "We create attractive, user-friendly and high-performing websites that help businesses build credibility, reach more customers and grow online.",
    seoDescription:
      "Website design and development for businesses: landing pages, corporate sites and web apps. Fast, mobile-friendly and SEO-ready, by DevFlowX Solutions.",
    icon: "app-window",
    problems: [
      "A website that looks dated or doesn't explain clearly what you offer.",
      "Visitors who land on the page but never get in touch.",
      "A slow or broken mobile experience that costs you customers.",
      "A site that is hard to update without calling a developer.",
    ],
    deliverables: [
      "Business websites and corporate websites",
      "High-converting landing pages for campaigns",
      "Custom web applications and customer portals",
      "Mobile-first, accessible design",
      "Contact forms, booking and analytics set up",
      "Hosting, SSL and launch support",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    process: standardProcess(
      "Component-driven pages built and reviewed with you in short cycles, so nothing at launch is a surprise.",
    ),
    faqs: [
      {
        question: "How long does a business website take?",
        answer:
          "It depends on size and content. After a short discovery we give you a phased plan with a realistic timeline.",
      },
      {
        question: "Will my website show up on Google?",
        answer:
          "We build with search in mind: fast pages, clean structure, proper metadata and mobile-friendly layouts. Rankings also depend on content and competition, so we never promise a position.",
      },
      {
        question: "Can I update the content myself?",
        answer:
          "Yes. We agree how you want to manage content up front and set that up, or we can handle updates for you.",
      },
    ],
    projectSlugs: ["kultur-tonight", "wyszukaj-dane", "dzbnb", "sudduth-reality"],
  },
  {
    slug: "ecommerce-solutions",
    title: "E-commerce Solutions",
    shortTitle: "E-commerce",
    summary:
      "Online stores that are easy to shop, simple to manage and ready to take payments from customers anywhere.",
    seoDescription:
      "E-commerce website development: online stores, smooth shopping experiences and secure payment gateway integration, built by DevFlowX Solutions.",
    icon: "shopping-cart",
    problems: [
      "Customers abandoning checkout because it is slow or confusing.",
      "Stock and orders managed across spreadsheets and messages.",
      "Payment options that don't match what your customers expect.",
      "A store that doesn't work well on phones.",
    ],
    deliverables: [
      "Custom online stores and product catalogues",
      "Smooth cart and checkout experience",
      "Payment gateway integration",
      "Live order and inventory updates",
      "Admin tools to manage products and orders",
      "Search-friendly product pages",
    ],
    technologies: ["Next.js", "Node.js", "Stripe", "Lemon Squeezy", "Socket.io", "Cloudflare R2", "PostgreSQL"],
    process: standardProcess(
      "Catalogue, checkout and payments are built and tested end to end before launch.",
    ),
    faqs: [
      {
        question: "Which payment providers can you integrate?",
        answer:
          "We have integrated Stripe and Lemon Squeezy, and can add cash-on-delivery or other methods depending on your market.",
      },
      {
        question: "Can you manage stock across more than one location?",
        answer:
          "Yes. Our Joryka platform, for example, handles multi-warehouse inventory with point of sale and invoicing.",
      },
      {
        question: "Can you improve an existing store?",
        answer:
          "Usually. We review it first, then agree whether to improve what exists or rebuild the parts holding you back.",
      },
    ],
    projectSlugs: ["zavaro", "joryka"],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    headline: "Custom Billing Software That Makes Online Shopping Easier and Hassle-Free.",
    summary:
      "We build customized billing and business management solutions that simplify transactions, manage orders and make everyday business operations easier.",
    seoDescription:
      "Custom billing and business management software that simplifies transactions and manages orders, plus dashboards and integrations, by DevFlowX Solutions.",
    icon: "code-xml",
    problems: [
      "Billing and orders handled in spreadsheets, messages or tools that don't fit.",
      "Everyday transactions that take too long to record and check.",
      "Off-the-shelf software that doesn't match how your business works.",
      "Systems that don't talk to each other.",
      "A software idea that needs to become a reliable product people can subscribe to.",
    ],
    deliverables: [
      "Custom billing and invoicing tailored to your business",
      "Order and customer management",
      "Business management systems and internal tools",
      "Custom dashboards and reporting",
      "Online ordering and payment features, where your project needs them",
      "SaaS products with subscriptions, roles and permissions",
      "API development and third-party integrations",
      "Documentation and a clean hand-off",
    ],
    technologies: ["TypeScript", "React", "Next.js", "Node.js", "Nest.js", "PostgreSQL", "Prisma", "Redis", "Docker"],
    process: standardProcess(
      "Iterative delivery in short cycles with working software you can review at every step.",
    ),
    faqs: [
      {
        question: "Can you take an existing MVP and make it production-ready?",
        answer:
          "Yes. We start with a technical review of the code, data and infrastructure, then agree a prioritised plan.",
      },
      {
        question: "Can you integrate with the tools we already use?",
        answer:
          "Usually. We routinely build against third-party REST APIs and webhooks, including Stripe, Calendly and CRM platforms.",
      },
      {
        question: "Does billing software include online payments or online shopping?",
        answer:
          "Only if your business needs it. Billing, invoicing and order management come first. We add online ordering, payment gateways such as Stripe, or integrations with your store when your project calls for them, and agree that scope with you up front.",
      },
      {
        question: "Who owns the code?",
        answer: "Ownership terms are agreed in the contract before work begins.",
      },
    ],
    projectSlugs: ["joryka", "codexa", "genetic-wellness-platform", "dentment"],
  },
  {
    slug: "ai-business-automation",
    title: "AI & Business Automation",
    shortTitle: "AI & Automation",
    summary:
      "Practical AI and automated workflows that remove repetitive work, with people kept in control of important decisions.",
    seoDescription:
      "AI integration and business automation: LLM integrations, workflow automation and intelligent business processes by DevFlowX Solutions.",
    icon: "brain-circuit",
    problems: [
      "Teams copying data between tools by hand.",
      "Follow-ups and notifications that depend on someone remembering.",
      "Documents like PDFs, resumes and emails that need to become clean data.",
      "Worry about unsafe outputs or runaway AI costs.",
    ],
    deliverables: [
      "Workflow automation across CRM, payments and email",
      "LLM integrations with structured outputs",
      "Document parsing and data extraction",
      "AI assistants and chat experiences",
      "Human approval steps and kill-switch controls",
      "Alerts and retries so failures never go unnoticed",
    ],
    technologies: ["OpenAI API", "OpenRouter", "DeepSeek", "RAG", "Webhooks", "GoHighLevel", "BullMQ", "TypeScript"],
    process: standardProcess(
      "One workflow at a time: built, verified against real data, then expanded.",
    ),
    faqs: [
      {
        question: "Where should we start with AI or automation?",
        answer:
          "With the single most repetitive, highest-volume task. We map it, automate it, measure it and then expand.",
      },
      {
        question: "How do you keep AI automation safe?",
        answer:
          "We use human approvals, structured outputs, audit trails and kill switches so automation stays controllable.",
      },
      {
        question: "Can AI be added to our existing product?",
        answer:
          "Usually. We scope one narrow, high-value feature, integrate it behind a flag and measure it before going further.",
      },
    ],
    projectSlugs: ["codexa", "smarthire", "ai-coach-chatbot", "genetic-wellness-platform"],
  },
  {
    slug: "digital-growth-seo",
    title: "Digital Growth & SEO",
    shortTitle: "Growth & SEO",
    summary:
      "Technical SEO and performance work that helps the right customers find your business online.",
    seoDescription:
      "Technical SEO, website performance optimization and online visibility improvements for businesses, by DevFlowX Solutions.",
    icon: "trending-up",
    problems: [
      "A website that search engines struggle to understand.",
      "Slow pages that frustrate visitors and hurt search performance.",
      "Missing or duplicated titles, descriptions and structured data.",
      "No clear view of where visitors come from or drop off.",
    ],
    deliverables: [
      "Technical SEO audit and fixes",
      "Metadata, structured data and sitemaps",
      "Core Web Vitals and speed optimization",
      "Content structure and internal linking",
      "Analytics and Search Console setup",
      "A prioritised improvement roadmap",
    ],
    technologies: ["Next.js", "Structured data", "Core Web Vitals", "Google Search Console", "Analytics"],
    process: standardProcess(
      "We audit first, fix the highest-impact issues, then measure before recommending more.",
    ),
    faqs: [
      {
        question: "Can you guarantee first-page rankings?",
        answer:
          "No honest agency can. We fix what is within our control, such as speed, structure and clarity, and report on real results.",
      },
      {
        question: "Do you work on sites you didn't build?",
        answer: "Yes. We start with an audit of the current site and agree a plan from there.",
      },
      {
        question: "How soon will we see results?",
        answer:
          "Technical fixes can help quickly, but search visibility generally builds over months and depends on competition.",
      },
    ],
    projectSlugs: ["zavaro", "wyszukaj-dane"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
