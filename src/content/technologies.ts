export type Technology = {
  slug: string;
  name: string;
  category: "Languages" | "Frontend" | "Backend" | "Data" | "AI" | "Cloud & DevOps" | "Quality";
  level: "Expert" | "Advanced" | "Solid";
  summary: string;
  usedIn: string[];
  proof: string[];
};

export const technologies: Technology[] = [
  {
    slug: "typescript",
    name: "TypeScript",
    category: "Languages",
    level: "Advanced",
    summary:
      "Typed contracts across Next.js apps, API routes, and shared modules — fewer runtime surprises when multiple roles share one codebase.",
    usedIn: ["b2b-pact", "wingrid-crm", "routelint", "vit-ap-website"],
    proof: [
      "Strict typing on B2B modules and CRM role surfaces",
      "RouteLint scanner types for captures, findings, and suites",
    ],
  },
  {
    slug: "javascript",
    name: "JavaScript",
    category: "Languages",
    level: "Expert",
    summary: "Day-to-day language for product UI, Node services, and teaching 500+ MERN learners.",
    usedIn: ["adya-intelligent", "adya-scripted-dialer", "paprly"],
    proof: ["Production EdTech apps", "DevTown curriculum delivery"],
  },
  {
    slug: "nextjs",
    name: "Next.js",
    category: "Frontend",
    level: "Expert",
    summary:
      "App Router products with API routes, middleware auth, metadata/SEO, and custom servers when WebSockets or workers demand it.",
    usedIn: ["routelint", "b2b-pact", "adya-intelligent", "vit-ap-website", "wingrid-crm"],
    proof: [
      "Official VIT-AP university site",
      "RouteLint on Vercel with long-running SEO scans",
      "Custom servers for Plivo WebSockets",
    ],
  },
  {
    slug: "react",
    name: "React",
    category: "Frontend",
    level: "Expert",
    summary: "Component systems for admin desks, dashboards, and marketing surfaces that stay maintainable.",
    usedIn: ["ugsot-admin", "paprly", "vit-ap-website"],
    proof: ["Complex role-aware UIs", "Official university site interfaces"],
  },
  {
    slug: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend",
    level: "Advanced",
    summary: "Fast design systems without fighting CSS debt — used across CRM, portfolio-grade landings, and internal tools.",
    usedIn: ["wingrid-crm", "citrus-pm", "routelint"],
    proof: ["WinGrid light-blue theme system", "Internal Citrus UI system"],
  },
  {
    slug: "nodejs",
    name: "Node.js / Express",
    category: "Backend",
    level: "Expert",
    summary: "REST APIs, workers, webhooks, and auth sessions — the spine of EdTech and automation products.",
    usedIn: ["b2b-pact", "ugsot-admin", "adya-scripted-dialer", "paprly"],
    proof: ["Payment integrations", "30–40% API response improvements", "Plivo webhook verification"],
  },
  {
    slug: "websockets",
    name: "WebSockets",
    category: "Backend",
    level: "Advanced",
    summary: "Live call dashboards and real-time agent sessions with session-scoped access.",
    usedIn: ["adya-intelligent", "adya-scripted-dialer"],
    proof: ["Authenticated /live/calls streams", "Voice agent session WebSockets"],
  },
  {
    slug: "mongodb",
    name: "MongoDB",
    category: "Data",
    level: "Expert",
    summary: "Document models for calling agents, B2B ops, and product CRUD with Atlas in production paths.",
    usedIn: ["b2b-pact", "adya-intelligent", "adya-scripted-dialer", "lms-platform"],
    proof: ["Shared calling_agent DB across Adya products", "Partner ops collections"],
  },
  {
    slug: "postgresql",
    name: "PostgreSQL",
    category: "Data",
    level: "Advanced",
    summary: "Relational backbone for RouteLint findings — pooler-aware deploys on Vercel.",
    usedIn: ["routelint"],
    proof: ["Supabase pooler URLs", "Scan findings and identities persistence"],
  },
  {
    slug: "redis",
    name: "Redis / BullMQ",
    category: "Data",
    level: "Advanced",
    summary: "Queues and rate limits for scans that cannot finish inside a single serverless invocation.",
    usedIn: ["routelint"],
    proof: ["Playwright worker consumers", "Async scan job pipelines"],
  },
  {
    slug: "rag",
    name: "RAG / Qdrant / LLMs",
    category: "AI",
    level: "Advanced",
    summary:
      "Closed-context retrieval for counselling knowledge — embeddings, collections, and voice/text playgrounds before go-live.",
    usedIn: ["adya-intelligent"],
    proof: ["60%+ drop in repetitive support queries", "PDF ingest → collection preview"],
  },
  {
    slug: "aws",
    name: "AWS (OIDC, ECR, SSM, Lambda, CloudFront)",
    category: "Cloud & DevOps",
    level: "Advanced",
    summary:
      "Reusable UGSOT release spine — GitHub OIDC, ECR, SSM, EC2 blue-green — plus Lambda/SQS/DynamoDB idempotency and CloudFront delivery. Deploy time down ~40–50%.",
    usedIn: [
      "cloudfront-delivery",
      "lms-platform",
      "routelint",
      "wingrid-crm",
      "b2b-pact",
      "online-sot",
      "iaib-platform",
    ],
    proof: [
      "Actions → OIDC → ECR → SSM → EC2 without SSH from CI",
      "Blue-green health gates and rollback windows in production",
      "Lambda deep-dives with real duplicate-delivery failure modes",
      "CloudFront-backed asset distribution",
    ],
  },
  {
    slug: "docker",
    name: "Docker",
    category: "Cloud & DevOps",
    level: "Advanced",
    summary:
      "Production containers on EC2 with Compose where persistence matters — plus local parity for Adya, CRM, and RouteLint workers.",
    usedIn: [
      "routelint",
      "adya-intelligent",
      "b2b-pact",
      "wingrid-crm",
      "citrus-pm",
      "online-sot",
      "iaib-platform",
    ],
    proof: [
      "Blue-green container cutovers with Nginx upstream switch",
      "Dockerfile.worker for Playwright",
      "Compose volume preservation for Mongo-backed apps",
    ],
  },
  {
    slug: "playwright",
    name: "Playwright",
    category: "Quality",
    level: "Advanced",
    summary: "UI traffic capture for security scanning and end-to-end flow automation experiments.",
    usedIn: ["routelint"],
    proof: ["RouteLint capture pipeline", "Signup→verify→order automation write-up"],
  },
];

export const techCategories = [
  "Languages",
  "Frontend",
  "Backend",
  "Data",
  "AI",
  "Cloud & DevOps",
  "Quality",
] as const;

export function getTechnology(slug: string) {
  return technologies.find((t) => t.slug === slug);
}
