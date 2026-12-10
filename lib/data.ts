export type Service = {
  title: string;
  description: string;
  capabilities: string[];
};

export type Client = {
  name: string;
  logo: string;
  logoAlt: string;
  logoClassName: string;
  url?: string;
  role: string;
  description: string;
  highlights: string[];
  tech: string[];
};

export type ActiveProduct = {
  name: string;
  badge: string;
  description: string;
  tech: string[];
  sprite: string;
  accent: string;
  href?: string;
  ctaLabel?: string;
};

export const services: Service[] = [
  {
    title: "Web Applications",
    description:
      "Full-stack web apps built with modern frameworks. From marketing sites to complex SaaS platforms — designed for performance, scalability, and clean UX.",
    capabilities: [
      "Next.js / React applications",
      "API design & backend systems",
      "Database architecture",
      "Authentication & access control",
    ],
  },
  {
    title: "Agentic Systems",
    description:
      "AI-powered agents and compound systems that handle real workflows. Not chatbot wrappers — actual autonomous agents that get work done.",
    capabilities: [
      "Autonomous coding agents",
      "Context engineering pipelines",
      "Multi-agent orchestration",
      "LLM integration & prompt systems",
    ],
  },
  {
    title: "Automation & Integration",
    description:
      "Connect your tools, automate your processes, and eliminate manual work. Custom workflows that run without babysitting.",
    capabilities: [
      "Workflow automation",
      "API integrations",
      "CI/CD pipelines",
      "Data sync & migration",
    ],
  },
];

export const clients: Client[] = [
  {
    name: "Flying Tigers Express",
    logo: "/fte-logo.svg",
    logoAlt: "Flying Tigers Express logo",
    logoClassName: "h-11 sm:h-14",
    url: "https://flyingtigersexpress.com",
    role: "Tech Lead · Consultant",
    description:
      "Nationwide logistics and courier platform — booking, shipment tracking, multi-hub and partner-branch operations, COD wallets and merchant settlement, invoicing, and notifications. One codebase serving an ops console, a customer portal, and native mobile apps.",
    highlights: [
      "Shopify app — merchants book, rate, and track FTE shipments straight from their storefront orders, with address coverage lookup and SMS updates",
      "Merchant COD wallets, rider custody, and automated settlement and invoicing",
      "Multi-hub, partner-branch, and walk-in booking flows with flight-level tracking",
      "Leading a team of 5 devs — architecture, PR review, releases, and production deploys",
    ],
    tech: [
      "Next.js",
      "NestJS",
      "React Native",
      "PostgreSQL",
      "Shopify",
      "Google Cloud",
    ],
  },
  {
    name: "Nurture Your Leads",
    logo: "/nyl-wordmark.svg",
    logoAlt: "Nurture Your Leads logo",
    logoClassName: "h-7 sm:h-9",
    url: "https://www.nurtureyourleads.com",
    role: "Lead Engineer",
    description:
      "SaaS CRM built from the ground up for sales teams — contact and deal pipelines, automated follow-up sequences, team workspaces, and permissions that reach down to the record level.",
    highlights: [
      "Team management with attribute-based access control (ABAC) and pooled lead routing",
      "Automated follow-up sequences and transactional email",
      "Instant contact and deal search powered by Typesense",
      "Subscription billing and multi-tenant workspaces",
    ],
    tech: ["Next.js", "tRPC", "Prisma", "Supabase", "Stripe", "Tailwind CSS"],
  },
  {
    name: "Zeta Group",
    logo: "/zeta-logo.png",
    logoAlt: "Zeta Group logo",
    logoClassName: "h-8 sm:h-10",
    url: "https://zetagroup.ph",
    role: "Lead Engineer · Platform Architect",
    description:
      "Multi-app real estate platform and brokerage operations monorepo — combining a Payload CMS 3 property portal with a dedicated Gross Commission Income (GCI), collections, and market comps engine.",
    highlights: [
      "Payload CMS 3 + Next.js property portal rebuild with automated CRM sync and parity testing",
      "GCI & Collections commission engine tracking brokerage splits, payouts, and receivables",
      "Market comps tooling and shared monorepo packages across client apps",
      "End-to-end WordPress-to-Payload migration and automated integration test suite",
    ],
    tech: ["Next.js", "Payload CMS", "TypeScript", "PostgreSQL", "Supabase", "pnpm"],
  },
  {
    name: "Kennko Coffee",
    logo: "/kennko-wordmark-blue.png",
    logoAlt: "Kennko Coffee logo",
    logoClassName: "h-8 sm:h-10",
    role: "Full-Stack & Systems Engineer",
    description:
      "Complete cafe operating platform in one monorepo — powering the customer website, online ordering, admin console, in-store tablet POS till, and a live interactive projector wall.",
    highlights: [
      "Customer storefront, online ordering (/order), and shop admin dashboard on Next.js & Supabase",
      "Dedicated tablet POS till with local sales persistence and shared pricing/discount engine",
      "Hono backend API with automated PGlite database tests and Android APK packaging",
      "Interactive cat-cafe projector wall synced in real time with incoming shop orders",
    ],
    tech: ["Next.js", "Hono", "TypeScript", "Supabase", "PostgreSQL", "Android"],
  },
];

export const activeProducts: ActiveProduct[] = [
  {
    name: "DexAI",
    badge: "Active Service",
    description:
      "Dedicated private AI employees set up end-to-end for solo founders and small teams (up to 5). Trained on your company & brand style, living right inside your WhatsApp, Telegram, Slack, or Discord.",
    tech: ["AI Employees", "Private Setup", "WhatsApp / Slack", "Done-For-You"],
    sprite: "rotom-dex",
    accent: "#9070e0",
    href: "/dexai",
    ctaLabel: "Explore DexAI →",
  },
  {
    name: "PocketShop",
    badge: "Active Product",
    description:
      "All-in-one operating platform for cafes and local shops — customer website, online ordering, tablet POS till with local sales persistence, admin dashboard, and a live interactive projector wall.",
    tech: ["Next.js", "Hono", "Tablet POS", "Supabase"],
    sprite: "pikachu",
    accent: "#38a89d",
    href: "/pocketshop",
    ctaLabel: "Explore PocketShop →",
  },
  {
    name: "Personal OS",
    badge: "Active Product",
    description:
      "Local-first personal operating system running daily logging, client task triage, billing sync, calendar automation, and a live interactive office powered by autonomous background agents.",
    tech: ["Local-First", "Daily Ops", "Background Agents", "Raftel Office"],
    sprite: "mew",
    accent: "#58b858",
    href: "#lab",
    ctaLabel: "See AI Lab ↓",
  },
];

export type Post = {
  title: string;
  description: string;
  tag: string;
  date: string;
};

export const posts: Post[] = [
  {
    title: "Building OpenClaw — a self-hosted AI agent platform",
    description:
      "Running 3 persistent AI agents + 9 on-demand sub-agents on an M1 server. Orchestration, memory systems, and autonomous coding — all self-hosted.",
    tag: "Agentic Systems",
    date: "2026-03",
  },
  {
    title: "Personal OS — how my daily operating system works",
    description:
      "A local-first personal operating system that runs my entire workflow end to end — unified daily logging, client task triage, billing sync, calendar automation, and a live interactive office driven by background agents.",
    tag: "Personal OS",
    date: "2026-02",
  },
];

export const socials = {
  email: "juliusbaliling25@gmail.com",
  github: "https://github.com/Illamapalooza",
  linkedin: "https://linkedin.com/in/juliusbaliling",
};
