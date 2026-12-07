import type { BlogPost } from "@/types";

/** Starter articles written for DevFlowX. Review and edit before publishing. */
export const posts: BlogPost[] = [
  {
    slug: "scope-an-mvp-without-overbuilding",
    title: "How to scope an MVP without overbuilding",
    excerpt:
      "A practical way to decide what goes into version one, what waits, and how to keep the first release genuinely useful.",
    category: "Product",
    date: "2026-11-10",
    readingMinutes: 5,
    author: "DevFlowX Team",
    sections: [
      {
        paragraphs: [
          "Most MVPs fail not because they were too small, but because they were unfocused. A good first release answers one question: will a specific user pay for, or consistently use, this solution to a specific problem?",
        ],
      },
      {
        heading: "Start from the job, not the feature list",
        paragraphs: [
          "Write down the single job your user is trying to get done. Every feature should be traceable to that job. If you cannot explain how a feature helps the user complete it, it is a candidate for version two.",
        ],
      },
      {
        heading: "A simple filter for every feature",
        paragraphs: ["Ask these questions about each item on the backlog:"],
        list: [
          "Does the core journey break without it?",
          "Can we deliver the same value manually for the first customers?",
          "Will it change what we learn from early users?",
          "Is it expensive to retrofit later, such as tenancy, permissions or billing?",
        ],
      },
      {
        heading: "Build the expensive-to-change parts properly",
        paragraphs: [
          "Cut features aggressively, but be careful with foundations. Data models, authentication and tenant isolation are costly to rewrite. Everything else — dashboards, settings, polish — can be iterative.",
        ],
      },
      {
        heading: "Ship, measure, repeat",
        paragraphs: [
          "Release to a small group early, instrument the core journey and let real behaviour set the roadmap. A short feedback loop beats a long specification every time.",
        ],
      },
    ],
  },
  {
    slug: "human-in-the-loop-ai-automation",
    title: "Human-in-the-loop AI: designing automation you can trust",
    excerpt:
      "Why approvals, kill switches and structured outputs matter when you let language models take real actions.",
    category: "AI",
    date: "2026-11-14",
    readingMinutes: 6,
    author: "DevFlowX Team",
    sections: [
      {
        paragraphs: [
          "Language models are excellent at reasoning over messy information, but they can also be confidently wrong. When a model's output triggers real actions — sending an email, updating a record, making a call — the cost of a mistake rises sharply.",
        ],
      },
      {
        heading: "Make outputs structured",
        paragraphs: [
          "Ask the model for JSON that conforms to a schema, validate it on your side and reject anything that does not fit. Free-form text should never be what your system acts on directly.",
        ],
      },
      {
        heading: "Add approval where the stakes are high",
        paragraphs: [
          "Not every action needs a human. Low-risk steps can run automatically, while high-impact ones queue for approval. Over time, as you gain confidence from reviewed decisions, you can widen what is automatic.",
        ],
      },
      {
        heading: "Always have a kill switch",
        paragraphs: [
          "Automation will occasionally misbehave. A clear, tested way to pause every AI-driven action at the tenant or system level turns a potential incident into a minor inconvenience.",
        ],
      },
      {
        heading: "Log everything",
        paragraphs: [
          "Store the inputs, model, prompt version, output and the decision taken. Audit trails make debugging, evaluation and customer trust possible.",
        ],
      },
    ],
  },
  {
    slug: "multi-tenant-saas-data-isolation",
    title: "Building software for many customers: keeping each customer's data private",
    excerpt:
      "If you plan to sell your software to other businesses, here is what customer data separation means and what to ask your developer.",
    category: "Software",
    date: "2026-11-18",
    readingMinutes: 5,
    author: "DevFlowX Team",
    sections: [
      {
        paragraphs: [
          "If you are building a software product that many businesses will use, one promise matters more than any feature: one customer must never see another customer's data. Losing that trust is very hard to win back.",
        ],
      },
      {
        heading: "Three common ways to separate customer data",
        paragraphs: ["Each option trades off protection, cost and effort to maintain:"],
        list: [
          "One shared database with every record tagged by customer: the simplest and cheapest option, and it depends on careful, consistent checks.",
          "A separate section of the database per customer: stronger separation, with more work to maintain.",
          "A completely separate database per customer: the strongest separation, and the highest cost.",
        ],
      },
      {
        heading: "What to ask your developer",
        paragraphs: [
          "Ask where customer separation is enforced. It should be handled centrally, so no one has to remember it on every screen, and it should be covered by automated tests that try to cross the line.",
        ],
      },
      {
        heading: "Add a second safety net",
        paragraphs: [
          "Modern databases such as PostgreSQL can enforce separation themselves. This acts as a backup, so a single mistake in the application does not become a data leak.",
        ],
      },
    ],
  },
  {
    slug: "reliable-background-jobs-queues-and-retries",
    title: "Why your business software should never make customers wait",
    excerpt:
      "Slow tasks like sending emails, taking payments or running AI should happen in the background. Here is why that matters and how it is done.",
    category: "Software",
    date: "2026-11-22",
    readingMinutes: 4,
    author: "DevFlowX Team",
    sections: [
      {
        paragraphs: [
          "Sending emails, taking payments and calling AI services can be slow, and sometimes they fail. If your website waits for each one while the customer watches a spinner, the whole experience feels unreliable.",
        ],
      },
      {
        heading: "Do the slow work in the background",
        paragraphs: [
          "A better design records the request, confirms it straight away and lets a background worker finish the job. Customers stay moving, and your team can see what is pending.",
        ],
      },
      {
        heading: "Try again automatically",
        paragraphs: [
          "Temporary failures are normal. Good systems retry with increasing pauses, give up after a sensible number of attempts and flag anything that keeps failing so a person can look at it.",
        ],
      },
      {
        heading: "Make retries safe",
        paragraphs: [
          "A retry must never charge a customer twice or send the same email twice. Ask your developer how the system prevents duplicates, so running a task again is always safe.",
        ],
      },
    ],
  },
];

export const blogCategories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const sortedPosts = () => [...posts].sort((a, b) => b.date.localeCompare(a.date));
