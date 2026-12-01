export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  org: string;
  period: string;
  featured?: boolean;
  status: string;
  links?: { label: string; href: string }[];
  stack: string[];
  highlights: string[];
  problem: string;
  contribution: string[];
  impact: string[];
  technicalDepth: string[];
  techSlugs: string[];
};

export const projects: Project[] = [
  {
    slug: "routelint",
    title: "RouteLint",
    tagline: "API leak scanner + free SEO/GEO check for vibe-coded apps",
    summary:
      "Record the calls a running app already makes. Replay them with no session and as a peer. Catch unguarded routes, IDOR, secrets, and forgotten paths — then score how the public site reads to search and answer engines.",
    org: "Founder product · sieve codebase",
    period: "2025 – Now",
    featured: true,
    status: "Live product",
    links: [
      { label: "routelint.com", href: "https://www.routelint.com/" },
      { label: "SEO + GEO check", href: "https://www.routelint.com/seo-geo" },
    ],
    stack: [
      "Next.js",
      "PostgreSQL",
      "Prisma",
      "BullMQ",
      "Redis",
      "Playwright",
      "Vercel",
      "Docker",
    ],
    highlights: [
      "Five security suites from live UI traffic — no OpenAPI required",
      "Anonymous + peer replay to surface IDOR and unguarded access",
      "Free SEO + GEO scores for crawlers, llms.txt, and JS-free readability",
      "Ownership proof, redacted evidence, and a split Vercel + worker deploy",
    ],
    problem:
      "AI-built and vibe-coded apps ship a polished UI fast and leave authz holes behind: User B opens User A’s invoice URL and still gets 200. Classic scanners want OpenAPI. Founders do not have it. Meanwhile the same sites can rank on Google and still be invisible to ChatGPT because robots.txt or JS-only content blocks answer engines.",
    contribution: [
      "Designed and built the product end to end: capture → replay → report, plus the public SEO/GEO surface.",
      "Playwright-based capture of XHR/fetch from a live UI, including query strings and JSON bodies.",
      "Differential testing across anonymous, User A, and peer identities to detect IDOR and unguarded routes.",
      "Suites for secret/PII exposure and sensitive path probes (/.env, /debug, /actuator).",
      "Ownership verification via DNS TXT or well-known file before security scans.",
      "Evidence redaction pipeline (tokens, emails, cards, hashes) before persistence.",
      "Free public SEO + GEO check: robots.txt, sitemap, llms.txt, AI crawler rules, raw HTML text, schema and dates — pass/warn/fail rows instead of a opaque score.",
      "Production architecture: Next.js on Vercel, always-on Playwright worker, managed Postgres + Redis, AES-256-GCM credential vault.",
    ],
    impact: [
      "A concrete answer to “how do I API-test a Cursor/Lovable/v0 app without Swagger?”",
      "Public GEO framing that recruiters and founders can try without an account.",
      "Dogfood fixture + one-command local stack so the security story is demonstrable, not theoretical.",
    ],
    technicalDepth: [
      "BullMQ job queue for long-running Chromium scans that serverless cannot hold.",
      "SSRF guards, production confirm flags, and read-only replay defaults.",
      "Prisma with pooler-aware DATABASE_URL / DIRECT_URL for Vercel builds.",
      "Login scans with encrypted bearer tokens; normal scans for signed-out surfaces.",
    ],
    techSlugs: [
      "nextjs",
      "typescript",
      "postgresql",
      "prisma",
      "playwright",
      "redis",
      "docker",
      "aws",
    ],
  },
  {
    slug: "adya-intelligent",
    title: "Adya Intelligent",
    tagline: "RAG-backed voice counselling agents on real telephony",
    summary:
      "Knowledge-backed voice agents with Qdrant, playgrounds, PDF ingest, and outbound intelligent test calls — not a chatbot demo, a counselling workflow.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    featured: true,
    status: "Production",
    stack: ["Next.js", "MongoDB", "Qdrant", "Plivo", "Sarvam", "WebSockets", "Docker"],
    highlights: [
      "Closed-context RAG over counselling knowledge collections",
      "Outbound intelligent Plivo dials with STT/TTS/LLM loop",
      "Text + voice playground before go-live",
      "Transcript, cost, and latency visibility for ops",
    ],
    problem:
      "Admissions and counselling teams drown in repetitive questions while still needing accurate, on-policy answers. Generic chatbots hallucinate. Phone outreach without knowledge grounding wastes dials.",
    contribution: [
      "Built the intelligent Adya surface: agent profiles, language, greeting, and per-agent Qdrant collections.",
      "PDF ingest → embedding → collection preview so knowledge stays curated.",
      "Playground for text and voice before campaigns go live.",
      "Outbound intelligent test calls over Plivo with Sarvam STT/TTS/LLM.",
      "Auth, role gates, live call WebSocket scoped by session, Dockerized deploy path.",
    ],
    impact: [
      "Paired with the broader AI calling platform that generated a consistent stream of qualified leads.",
      "RAG chatbot work on the same stack cut repetitive support queries by 60%+.",
      "Ops can see cost and latency instead of flying blind on every conversation.",
    ],
    technicalDepth: [
      "Custom Next.js server for Plivo WebSocket + embedding/Qdrant warmup.",
      "Shared MongoDB calling_agent database with scripted dialer sibling products.",
      "Local embeddings + Qdrant for closed-context retrieval.",
    ],
    techSlugs: ["nextjs", "nodejs", "mongodb", "rag", "docker", "websockets"],
  },
  {
    slug: "adya-scripted-dialer",
    title: "Adya Scripted Dialer",
    tagline: "Campaign voice + IVR dialer with orchestration controls",
    summary:
      "Scripted outbound campaigns and IVR graphs: schedule, pause, resume, concurrency, retries, analytics — the operational half of AI voice outreach.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    featured: true,
    status: "Production",
    stack: ["Next.js", "MongoDB", "Plivo", "Sarvam", "WebSockets", "Docker"],
    highlights: [
      "Script library, category campaigns, schedules, post-call flows",
      "IVR script graphs with DTMF and TTS cache",
      "Live campaign orchestration with concurrency and retries",
      "Webhook signature verification and hardened session cookies",
    ],
    problem:
      "Manual reminder and confirmation calls do not scale. Teams need scripted fidelity, IVR branching, and campaign controls without losing auditability.",
    contribution: [
      "Owned scripted Adya + dialer workspaces: scripts, campaigns, logs, analytics.",
      "IVR graph flows with DTMF handling and TTS caching.",
      "Campaign workers on a custom server alongside Plivo WebSockets.",
      "Security: Plivo signature verification, rate-limited login, CSP headers, role-gated APIs.",
    ],
    impact: [
      "Automated reminder campaigns and dedicated outreach tracks on one platform.",
      "Conversation intelligence and operational visibility for admissions engagement.",
      "Measurable shift from manual dialing to orchestrated AI voice workflows.",
    ],
    technicalDepth: [
      "Campaign workers + live /live/calls WebSocket with session auth.",
      "SameSite cookie strategy and production Secure flags.",
      "Separation of intelligent RAG product vs scripted/IVR product for clear ownership.",
    ],
    techSlugs: ["nextjs", "nodejs", "mongodb", "docker", "websockets"],
  },
  {
    slug: "b2b-pact",
    title: "B2B Partner Ops (PACT)",
    tagline: "Meetings, MOUs, events, UTM, hierarchy — the desk partners run from",
    summary:
      "Role-aware B2B operations platform: network partners, consultants, MOU workflows, event close-out, reports, and an assistant widget — Next.js frontend with Express/Mongo backend.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    featured: true,
    status: "Production",
    stack: ["Next.js", "TypeScript", "Express", "MongoDB", "Docker", "Vitest"],
    highlights: [
      "Admin / B2B / consultant panels with shared auth session model",
      "MOU document flows, contracts sheet preview, event sheets",
      "Meetings with geo, ICS, on-site/online completion paths",
      "Reports desk, UTM tooling, hierarchy trees, Ask PACT assistant",
    ],
    problem:
      "Partner and consultant operations lived across sheets, chats, and tribal knowledge. MOUs, meetings, and events needed one authoritative desk with role-correct access.",
    contribution: [
      "Built and evolved major AppFrontend modules: events, meetings, MOU, network partners, dashboards, reports, UTM, users.",
      "API route layer for auth refresh, media upload, IFSC lookup, meeting actions, event sheets.",
      "Theme system, mobile meeting composer, open-to-close event strips.",
      "Test coverage with Vitest on critical close-out and calendar logic.",
      "Docker Compose based local full-stack workflow.",
    ],
    impact: [
      "Counselors and admins operate from one product instead of scattered tools.",
      "Role-based surfaces reduce accidental cross-team access.",
      "Faster close-out of meetings and events with structured completion flows.",
    ],
    technicalDepth: [
      "Modular frontend architecture under src/modules with shared HTTP helpers.",
      "Cookie/session auth with refresh paths and internal API relay.",
      "Atlas-backed Mongo for production data paths.",
    ],
    techSlugs: ["nextjs", "typescript", "nodejs", "mongodb", "docker"],
  },
  {
    slug: "assessment-engine",
    title: "Assessment Engine",
    tagline: "Timed exams, practice, results — entrance path without manual chaos",
    summary:
      "Examination platform work for uGNET-style flows: authentication, assessments, practice, results, and post-exam services that keep admissions moving.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    status: "Production",
    stack: ["Next.js", "Node.js", "MongoDB", "Docker"],
    highlights: [
      "Candidate journey from register → timed test → result",
      "Auto-save / auto-submit patterns for reliability under pressure",
      "Admin activity integration and deployment-ready Docker path",
    ],
    problem:
      "Institutes cannot run entrance-scale assessment by hand. Timing, integrity, scoring, and handoff into admission need software ownership.",
    contribution: [
      "Contributed to assessment engine surfaces and admin activity integration.",
      "Deployment and operational documentation for a runnable team artifact.",
      "Worked across the exam lifecycle that feeds downstream LMS and admin tools.",
    ],
    impact: [
      "Candidates complete timed assessments without institute staff babysitting every step.",
      "Results and post-exam services become productized instead of spreadsheet-driven.",
    ],
    technicalDepth: [
      "Next.js app with Dockerized deploy story.",
      "Activity emitter patterns for admin observability.",
    ],
    techSlugs: ["nextjs", "nodejs", "mongodb", "docker"],
  },
  {
    slug: "lms-platform",
    title: "LMS Platform",
    tagline: "Course publishing, video, and learning modules for the institute",
    summary:
      "Learning platform workflows where content lands in cloud storage and admins publish from the product — including ICPC-related learning tracks.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    status: "Production",
    stack: ["Next.js", "Node.js", "AWS S3", "MongoDB"],
    highlights: [
      "Course upload and content management workflows",
      "Secure video/course storage patterns on S3",
      "Admin/publish path instead of ad-hoc asset sharing",
    ],
    problem:
      "Course assets and videos were passed around outside the product. Publishing needed access control and a durable storage story.",
    contribution: [
      "Built and maintained LMS frontend/backend pieces for course and content flows.",
      "S3-backed storage patterns with access kept under control.",
      "Operational scripts and dockerized environments for team delivery.",
    ],
    impact: [
      "Admins publish from the product instead of Slack + Drive roulette.",
      "Students get a coherent learning surface tied to institute programs.",
    ],
    technicalDepth: [
      "Split frontend/backend with docker-compose orchestration.",
      "Cloud object storage for large media.",
    ],
    techSlugs: ["nextjs", "nodejs", "aws", "mongodb", "docker"],
  },
  {
    slug: "ugsot-admin",
    title: "uGSOT Admin Portal",
    tagline: "Counselors and admins: students, exams, downloads, day-to-day ops",
    summary:
      "Internal admin desk for institute operations — counsellor data flows, entrance exam dates, download architecture, and Dockerized deployment.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    status: "Production",
    stack: ["React", "Node.js", "Express", "JWT", "Docker"],
    highlights: [
      "Role-aware operational modules for counselors and admins",
      "Download optimization architecture for heavy assets",
      "Deployment guides and Docker setup for repeatable releases",
    ],
    problem:
      "Institute staff needed one place for students, assessments, and operational work with clear access boundaries.",
    contribution: [
      "Shipped admin portal modules and counsellor data flow documentation.",
      "Designed download architecture and optimization for large operational assets.",
      "Hardened deploy story with Docker and runbooks.",
    ],
    impact: [
      "Daily operations sit in one desk instead of fragmented tools.",
      "Faster, more reliable downloads under real counsellor load.",
    ],
    technicalDepth: [
      "JWT/RBAC patterns for internal tooling.",
      "Performance work on download paths that matter at campus scale.",
    ],
    techSlugs: ["react", "nodejs", "aws", "docker"],
  },
  {
    slug: "wingrid-crm",
    title: "WinGrid CRM",
    tagline: "Multi-org sales CRM with role-aware pipeline and analytics",
    summary:
      "Sales CRM blueprint turned into a working product: leads, opportunities, tasks, analytics, audit log, CSV import, and super-admin org control.",
    org: "Product build",
    period: "2025 – Now",
    status: "Product blueprint shipped",
    stack: ["Next.js", "TypeScript", "Tailwind", "Docker"],
    highlights: [
      "Org admin / manager / executive / super-admin role surfaces",
      "Kanban opportunities, bulk lead ops, saved views, CSV import",
      "Analytics funnel, audit log, permission matrix",
    ],
    problem:
      "Sales teams need CRM software that respects org boundaries and does not lie about integrations that are not built yet.",
    contribution: [
      "Implemented the full CRM front-end from product blueprint: auth, dashboard, leads, opportunities, tasks, accounts, analytics, settings.",
      "Role-aware dashboards and permission matrix.",
      "Honest integrations page — lists decisions required before connections, no fake “connected” states.",
      "Docker staging/production compose paths.",
    ],
    impact: [
      "Demo-ready multi-org CRM that sells the workflow, not vaporware toggles.",
      "Clear audit story for super-admin workspace entry.",
    ],
    technicalDepth: [
      "Next.js 16 App Router + Tailwind v4 design system.",
      "Keyboard-accessible kanban and bulk operations UX.",
    ],
    techSlugs: ["nextjs", "typescript", "tailwind", "docker"],
  },
  {
    slug: "winno",
    title: "Winno",
    tagline: "Live quiz & poll rooms over WebSockets",
    summary:
      "Admin configures an experience, shares a join link/QR, hosts the room while players sync live — orange-branded real-time engagement.",
    org: "Product build",
    period: "2025",
    status: "Shipped",
    stack: ["Next.js", "WebSockets", "Docker", "Tailwind"],
    highlights: [
      "Host + player sync over dedicated socket service",
      "QR/join link flow for rooms",
      "Split web + socket Docker deploy",
    ],
    problem:
      "Live classroom and event engagement needs low-latency sync without a heavy third-party quiz tax.",
    contribution: [
      "Built live quiz/poll platform with admin host controls and player rooms.",
      "WebSocket service for game-state sync.",
      "Brand system and dual Dockerfile deploy (web + socket).",
    ],
    impact: [
      "Real-time rooms that feel immediate for hosts and players.",
      "Reusable pattern for live EdTech engagement.",
    ],
    technicalDepth: [
      "Separate socket process for scale isolation from Next.js.",
      "Docker Compose multi-service local parity.",
    ],
    techSlugs: ["nextjs", "websockets", "docker", "tailwind"],
  },
  {
    slug: "frameflow",
    title: "Frameflow",
    tagline: "AI marketing video studio with async job pipeline",
    summary:
      "Campaign brief + product asset → scene-based video generation jobs with Postgres, S3, Redis/BullMQ, and provider adapters.",
    org: "Product build",
    period: "2025",
    status: "Architecture shipped",
    stack: ["Next.js", "PostgreSQL", "Redis", "BullMQ", "S3", "Docker"],
    highlights: [
      "Async generation worker with queue boundaries",
      "Adapter pattern for storage, queue, and video providers",
      "In-memory fallback so UI stays demoable without infra",
    ],
    problem:
      "Marketing video generation is slow and brittle when the UI blocks on GPU work. Teams need jobs, credits, and durable outputs.",
    contribution: [
      "Designed Frameflow architecture: studio UI, jobs, assets, credits, worker.",
      "Adapter boundaries so providers can swap without rewriting the product.",
      "Docker Compose infra mode with migrations.",
    ],
    impact: [
      "A credible AI video pipeline story with production-shaped boundaries.",
      "UI remains usable even when infra env vars are absent.",
    ],
    technicalDepth: [
      "BullMQ workers for long-running generation.",
      "Presigned S3 uploads/downloads.",
      "Drizzle/Postgres persistence for projects and outputs.",
    ],
    techSlugs: ["nextjs", "postgresql", "redis", "aws", "docker"],
  },
  {
    slug: "college1st",
    title: "College1st",
    tagline: "SEO-first entrance prep landing + lead capture",
    summary:
      "Engineering entrance prep marketing surface with sitemap, robots, lead API, and blue-green deploy scripts.",
    org: "Growth / EdTech",
    period: "2025",
    status: "Shipped",
    stack: ["Next.js", "Tailwind", "Docker"],
    highlights: [
      "SEO primitives: sitemap, robots, structured landing sections",
      "Lead capture API",
      "Blue-green deploy script for safer releases",
    ],
    problem:
      "Entrance prep acquisition needs pages that rank and convert — not just look pretty in Figma.",
    contribution: [
      "Built the landing assembly, lead API, and SEO scaffolding.",
      "Blue-green deploy script for production cutovers.",
      "Analytics hook points for measurement.",
    ],
    impact: [
      "Faster path from campaign click to captured lead.",
      "Deploy habit that reduces downtime risk on marketing launches.",
    ],
    technicalDepth: [
      "Next.js metadata + sitemap/robots routes.",
      "Blue-green shell orchestration.",
    ],
    techSlugs: ["nextjs", "tailwind", "docker"],
  },
  {
    slug: "vit-ap-website",
    title: "VIT-AP University Website",
    tagline: "Official university site — Next.js, inaugurated in production",
    summary:
      "Developed and maintained the official VIT-AP University website: responsive UI, feature work, stack modernization, and production performance.",
    org: "VIT-AP University",
    period: "Sep 2023 – Dec 2024",
    featured: true,
    status: "Live",
    links: [{ label: "vitap.ac.in", href: "https://www.vitap.ac.in/" }],
    stack: ["Next.js", "React", "TypeScript"],
    highlights: [
      "Official launch inaugurated by the Chancellor",
      "Responsive, accessible interfaces from UI/UX designs",
      "Production deployments and performance optimization",
    ],
    problem:
      "A university site is a high-traffic public surface. It must stay fast, accessible, and maintainable across many stakeholders.",
    contribution: [
      "Translated designs into production-ready Next.js interfaces.",
      "Built and integrated new website features across devices.",
      "Collaborated on tech stack modernization and migrations.",
      "Contributed to production deployments and performance work.",
    ],
    impact: [
      "Public portal for programs, research, events, and student resources.",
      "Real production ownership early in the career — not sandbox apps.",
    ],
    technicalDepth: [
      "Next.js + TypeScript at institutional scale.",
      "Accessibility and responsive discipline under real traffic.",
    ],
    techSlugs: ["nextjs", "react", "typescript"],
  },
  {
    slug: "paprly",
    title: "Paprly",
    tagline: "Invoicing + paperwork platform for small businesses",
    summary:
      "Free invoicing platform with team management and employee onboarding workflows to centralize business documents.",
    org: "Side / product",
    period: "2024 – 2025",
    status: "Shipped",
    stack: ["React", "Node.js", "MongoDB"],
    highlights: [
      "Create, manage, and share professional invoices",
      "Team and onboarding workflows for documents",
      "Responsive interfaces aimed at non-technical operators",
    ],
    problem:
      "Small teams still chase invoices and paperwork across email threads. They need a simple product, not an enterprise ERP.",
    contribution: [
      "Built invoicing flows and document-centric team features.",
      "Backend integrations for sharing and management.",
      "UX focused on reducing manual paperwork friction.",
    ],
    impact: [
      "Businesses get a free path to professional invoices and centralized docs.",
      "Mentr by Paprly later went open source in the broader ecosystem.",
    ],
    technicalDepth: [
      "MERN patterns for CRUD-heavy business workflows.",
      "Multi-user document ownership concerns.",
    ],
    techSlugs: ["react", "nodejs", "mongodb"],
  },
  {
    slug: "citrus-pm",
    title: "Citrus Internal PM",
    tagline: "Internal full-stack boilerplate turned PM tooling base",
    summary:
      "Next.js + MongoDB + Supabase internal stack with health checks and CRUD APIs — a clean foundation for internal product work.",
    org: "Internal tooling",
    period: "2025",
    status: "Internal",
    stack: ["Next.js", "MongoDB", "Supabase", "Tailwind", "Docker"],
    highlights: [
      "App Router API routes for health and CRUD demos",
      "Mongo + Supabase dual-client setup",
      "Docker Compose for local parity",
    ],
    problem:
      "Internal tools die when every repo reinvents auth, DB clients, and deploy. Teams need a boring, correct starter.",
    contribution: [
      "Structured the boilerplate: API routes, clients, types, docker-compose.",
      "Clear env failure modes (503 with messages) so misconfig is obvious.",
    ],
    impact: [
      "Faster internal feature starts with shared conventions.",
      "Fewer “works on my machine” surprises.",
    ],
    technicalDepth: [
      "Browser/server/admin Supabase clients.",
      "Dev Mongo connection caching patterns.",
    ],
    techSlugs: ["nextjs", "mongodb", "tailwind", "docker"],
  },
  {
    slug: "cloudfront-delivery",
    title: "Asset Optimization & CloudFront Delivery",
    tagline: "Distribute content efficiently at scale on AWS",
    summary:
      "Designed and developed an asset optimization and distribution platform leveraging AWS CloudFront for efficient global delivery.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    status: "Production",
    stack: ["AWS CloudFront", "S3", "CI/CD", "Node.js"],
    highlights: [
      "CloudFront-backed distribution for heavy assets",
      "Optimization path for delivery at campus/product scale",
      "Tied into broader AWS CI/CD and uptime goals",
    ],
    problem:
      "Unoptimized assets and origin-direct delivery burn latency and cost when students and counselors hit the system together.",
    contribution: [
      "Designed distribution approach with CloudFront.",
      "Tied asset delivery into deploy and ops practices.",
      "Performance mindset carried into admin download architecture.",
    ],
    impact: [
      "Faster asset delivery for end users.",
      "Supports the wider 30–40% API response improvement workstream.",
    ],
    technicalDepth: [
      "CDN caching behavior and origin design.",
      "AWS delivery paired with CI/CD discipline.",
    ],
    techSlugs: ["aws", "nodejs", "docker"],
  },
  {
    slug: "sih-2024",
    title: "Smart India Hackathon 2024",
    tagline: "National finals champions — led the team to ship under pressure",
    summary:
      "Team lead for a SIH 2024 winning solution. Conceptualized, implemented, and demoed under brutal deadlines — then coached the next cohort via webinars.",
    org: "Smart India Hackathon",
    period: "2024",
    featured: true,
    status: "Winner",
    stack: ["Full-stack", "Rapid prototyping", "Team leadership"],
    highlights: [
      "SIH 2024 Finals champions",
      "Led teammates through concept → implementation → demo",
      "Later hosted “Road to Victory” sessions for SIH 2025 aspirants",
    ],
    problem:
      "National hackathons reward clarity under chaos: pick the right problem, ship a demo that survives judges, and communicate impact.",
    contribution: [
      "Led the team through problem selection, architecture, and delivery.",
      "Owned critical implementation and presentation narrative.",
      "Shared the playbook publicly for the next year’s participants.",
    ],
    impact: [
      "National recognition and proof of shipping under constraint.",
      "Community impact via free winner-led webinars.",
    ],
    technicalDepth: [
      "Compression of product discovery + engineering into days.",
      "Demo reliability as a first-class engineering concern.",
    ],
    techSlugs: ["react", "nodejs", "mongodb"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}
