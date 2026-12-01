export type ProjectKind = "work" | "personal";

export type ProjectCategory =
  | "AI & Voice"
  | "B2B & Sales"
  | "EdTech Platform"
  | "Cloud Delivery"
  | "Institutional"
  | "Founder Product"
  | "Recognition";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  org: string;
  period: string;
  category: ProjectCategory;
  audience: string;
  role: string;
  /** Defaults to production / client work when omitted. */
  kind?: ProjectKind;
  featured?: boolean;
  status: string;
  links?: { label: string; href: string }[];
  stack: string[];
  highlights: string[];
  /** Product features / modules I shipped or owned. */
  features: string[];
  problem: string;
  contribution: string[];
  impact: string[];
  technicalDepth: string[];
  /** Per-product CI/CD and runtime ownership. */
  devops?: {
    method: string;
    bullets: string[];
  };
  techSlugs: string[];
};

export const projectCategories: ProjectCategory[] = [
  "AI & Voice",
  "B2B & Sales",
  "EdTech Platform",
  "Cloud Delivery",
  "Institutional",
  "Founder Product",
  "Recognition",
];

export const projects: Project[] = [
  {
    slug: "routelint",
    title: "RouteLint",
    tagline: "API leak scanner + free SEO/GEO check for vibe-coded apps",
    summary:
      "A founder product I own end to end: capture the API calls a running app already makes, replay them anonymously and as a peer, catch IDOR and unguarded routes, then score how the public site reads to search and answer engines.",
    org: "Founder product · sieve codebase",
    period: "2025 – Now",
    category: "Founder Product",
    audience: "Founders shipping AI/vibe-coded apps without OpenAPI",
    role: "Founder · product + security + deploy architecture",
    kind: "personal",
    featured: true,
    status: "Live product",
    links: [
      { label: "routelint.com", href: "https://www.routelint.com/" },
      { label: "SEO + GEO check", href: "https://www.routelint.com/seo-geo" },
    ],
    stack: ["Next.js", "PostgreSQL", "BullMQ", "Redis", "Playwright", "Vercel", "Docker"],
    highlights: [
      "Five security suites from live UI traffic — no OpenAPI required",
      "Anonymous + peer replay to surface IDOR and unguarded access",
      "Free SEO + GEO scores for crawlers, llms.txt, and JS-free readability",
      "Split Vercel control plane + always-on Playwright worker",
    ],
    features: [
      "Live UI XHR/fetch capture including query strings and JSON bodies",
      "Anonymous vs authenticated vs peer replay for IDOR detection",
      "Secret / PII exposure and sensitive path probes (/.env, /debug, /actuator)",
      "Domain ownership proof via DNS TXT or well-known file",
      "Evidence redaction before persistence (tokens, emails, cards, hashes)",
      "Public SEO + GEO checker: robots, sitemap, llms.txt, AI crawlers, raw HTML text",
      "Login scans with encrypted bearer tokens vs signed-out normal scans",
      "Pass / warn / fail report rows instead of opaque vanity scores",
    ],
    problem:
      "AI-built apps ship a polished UI fast and leave authz holes behind. Classic scanners want OpenAPI. Founders do not have it. The same sites can rank on Google and still be invisible to ChatGPT.",
    contribution: [
      "Designed and built capture → replay → report end to end, plus the public SEO/GEO surface.",
      "Owned security suites, ownership verification, redaction pipeline, and dogfood fixture.",
      "Split architecture when serverless could not hold Chromium: Vercel + always-on worker.",
    ],
    impact: [
      "A concrete answer to “how do I API-test a Cursor/Lovable/v0 app without Swagger?”",
      "Public GEO framing recruiters and founders can try without an account.",
      "Demonstrable security story with one-command local stack — not a slide deck.",
    ],
    technicalDepth: [
      "BullMQ for long-running Chromium scans that serverless cannot hold.",
      "SSRF guards, production confirm flags, and read-only replay defaults.",
      "Pooler-aware DATABASE_URL / DIRECT_URL for Vercel builds.",
      "AES-256-GCM credential vault for login-scan secrets.",
    ],
    devops: {
      method: "Vercel + always-on Docker worker + managed Postgres/Redis",
      bullets: [
        "Control plane on Vercel; Playwright worker always-on because scan jobs outlive serverless limits.",
        "Shared Postgres + Redis across plane and worker with queue-backed scan jobs.",
        "One-command local dogfood stack for demos and regression.",
      ],
    },
    techSlugs: ["nextjs", "typescript", "postgresql", "playwright", "redis", "docker", "aws"],
  },
  {
    slug: "adya-intelligent",
    title: "Adya Intelligent",
    tagline: "RAG-backed voice counselling agents on real telephony",
    summary:
      "A distinct AI voice product — not the scripted dialer. Knowledge-backed counselling agents with Qdrant collections, PDF ingest, text/voice playgrounds, and outbound intelligent Plivo test calls with cost and latency visibility.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    category: "AI & Voice",
    audience: "Admissions & counselling teams needing on-policy answers on phone and chat",
    role: "Product engineer · RAG + voice + Docker deploy path",
    featured: true,
    status: "Production",
    stack: ["Next.js", "MongoDB", "Qdrant", "Plivo", "Sarvam", "WebSockets", "Docker"],
    highlights: [
      "Closed-context RAG over counselling knowledge collections",
      "Outbound intelligent Plivo dials with STT/TTS/LLM loop",
      "Text + voice playground before go-live",
      "Transcript, cost, and latency visibility for ops",
    ],
    features: [
      "Agent profiles with language, greeting, and per-agent Qdrant collections",
      "PDF ingest → embedding → collection preview for curated knowledge",
      "Text playground for answer quality before campaigns go live",
      "Voice playground with the same RAG path as production calls",
      "Outbound intelligent test calls over Plivo + Sarvam STT/TTS/LLM",
      "Live call WebSocket streams scoped by authenticated session",
      "Transcript, cost, and latency dashboards for ops",
      "Role gates so only the right staff can launch or inspect agents",
    ],
    problem:
      "Counselling teams drown in repetitive questions. Generic chatbots hallucinate. Phone outreach without knowledge grounding wastes dials and creates compliance risk.",
    contribution: [
      "Built the intelligent Adya surface as its own product — separate from scripted/IVR campaigns.",
      "Owned agent knowledge lifecycle: ingest, collections, playgrounds, outbound intelligent calls.",
      "Auth, role gates, live call WebSocket, and Dockerized deploy path for the voice stack.",
    ],
    impact: [
      "Paired with the AI calling platform that generated a consistent stream of qualified leads.",
      "RAG work on this stack cut repetitive support queries by 60%+.",
      "Ops see cost and latency instead of flying blind on every conversation.",
    ],
    technicalDepth: [
      "Custom Next.js server for Plivo WebSocket + embedding/Qdrant warmup.",
      "Shared MongoDB calling_agent database with the scripted dialer sibling — separate product surfaces.",
      "Local embeddings + Qdrant for closed-context retrieval.",
    ],
    devops: {
      method: "Dockerized EC2 deploy · custom server for WebSockets",
      bullets: [
        "Dockerized deploy path for the intelligent voice stack.",
        "Custom server process because Plivo WebSockets and embedding warmup do not fit a plain static Next host.",
        "Session-scoped live streams so ops tooling does not leak across users.",
      ],
    },
    techSlugs: ["nextjs", "nodejs", "mongodb", "rag", "docker", "websockets"],
  },
  {
    slug: "adya-scripted-dialer",
    title: "Adya Scripted Dialer",
    tagline: "Campaign voice + IVR dialer with orchestration controls",
    summary:
      "The operational half of AI voice outreach — a separate product from Adya Intelligent. Scripted outbound campaigns, IVR graphs, concurrency, retries, analytics, and hardened Plivo webhooks.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    category: "AI & Voice",
    audience: "Admissions ops running reminder, confirmation, and IVR campaigns at scale",
    role: "Product engineer · campaign orchestration + security hardening",
    featured: true,
    status: "Production",
    stack: ["Next.js", "MongoDB", "Plivo", "Sarvam", "WebSockets", "Docker"],
    highlights: [
      "Script library, category campaigns, schedules, post-call flows",
      "IVR script graphs with DTMF and TTS cache",
      "Live campaign orchestration with concurrency and retries",
      "Webhook signature verification and hardened session cookies",
    ],
    features: [
      "Script library and category-based campaign builder",
      "Schedule, pause, resume, concurrency, and retry controls",
      "IVR graph editor with DTMF branching",
      "TTS caching to cut repeat synthesis cost",
      "Post-call flows and campaign analytics",
      "Live /live/calls WebSocket for operators",
      "Campaign logs and conversation intelligence views",
      "Plivo webhook signature verification + rate-limited login + CSP",
    ],
    problem:
      "Manual reminder and confirmation calls do not scale. Teams need scripted fidelity and IVR branching without losing auditability — and without mixing this with the RAG counselling product.",
    contribution: [
      "Owned scripted Adya + dialer workspaces as a product distinct from intelligent RAG agents.",
      "Built IVR graphs, campaign workers, and live orchestration controls.",
      "Hardened production security: signature verification, cookies, CSP, role-gated APIs.",
    ],
    impact: [
      "Automated reminder campaigns and dedicated outreach tracks on one platform.",
      "Measurable shift from manual dialing to orchestrated AI voice workflows.",
      "Clear ownership boundary between intelligent RAG agents and scripted/IVR campaigns.",
    ],
    technicalDepth: [
      "Campaign workers + authenticated live call WebSocket on a custom server.",
      "SameSite cookie strategy and production Secure flags.",
      "Shared calling DB with intentional product separation in the UI and workflows.",
    ],
    devops: {
      method: "Docker on EC2 · custom server for campaign workers + WebSockets",
      bullets: [
        "Dockerized runtime for scripted dialer and campaign workers.",
        "Worker + WebSocket process co-located where telephony callbacks demand it.",
        "Production cookie/CSP/rate-limit posture treated as deploy requirements, not polish.",
      ],
    },
    techSlugs: ["nextjs", "nodejs", "mongodb", "docker", "websockets"],
  },
  {
    slug: "b2b-pact",
    title: "PACT — B2B Partner Ops",
    tagline: "Meetings, MOUs, events, UTM, hierarchy — the desk partners actually run",
    summary:
      "Standalone B2B operations product for network partners and consultants: role-aware panels, MOU workflows, meeting completion, event close-out, reports, UTM tooling, and an assistant widget — with a Compose/ECR release path that preserves Mongo.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    category: "B2B & Sales",
    audience: "B2B admins, network partners, and consultants",
    role: "Full-stack product owner · modules + APIs + safe deploys",
    featured: true,
    status: "Production",
    stack: ["Next.js", "TypeScript", "Express", "MongoDB", "Docker", "ECR"],
    highlights: [
      "Admin / B2B / consultant panels with shared auth session model",
      "MOU document flows, contracts sheet preview, event sheets",
      "Meetings with geo, ICS, on-site/online completion paths",
      "Compose + ECR releases that preserve the Mongo volume",
    ],
    features: [
      "Admin, B2B, and consultant panels on a shared auth session model",
      "Network partner and consultant hierarchy trees",
      "MOU document workflows and contracts sheet preview",
      "Meetings with geo, ICS calendar, on-site/online completion",
      "Event open-to-close strips and event sheet capture",
      "Reports desk and UTM campaign tooling",
      "Ask PACT assistant widget for operator questions",
      "Media upload, IFSC lookup, and internal API relay routes",
      "Mobile meeting composer for field completion",
    ],
    problem:
      "Partner ops lived across sheets, chats, and tribal knowledge. MOUs, meetings, and events needed one authoritative desk with role-correct access — and deploys that do not wipe the database.",
    contribution: [
      "Built and evolved the major frontend modules: events, meetings, MOU, partners, dashboards, reports, UTM, users.",
      "Owned API routes for auth refresh, media, IFSC, meeting actions, and event sheets.",
      "Designed Compose + ECR release habits that keep the existing MongoDB volume intact.",
    ],
    impact: [
      "Counselors and admins operate from one product instead of scattered tools.",
      "Role-based surfaces reduce accidental cross-team access.",
      "Faster close-out of meetings and events with structured completion flows.",
    ],
    technicalDepth: [
      "Modular frontend under src/modules with shared HTTP helpers.",
      "Cookie/session auth with refresh paths and internal API relay.",
      "Vitest coverage on critical close-out and calendar logic.",
    ],
    devops: {
      method: "Docker Compose + ECR · volume-preserving releases",
      bullets: [
        "Dedicated pact_registry path for versioned application images.",
        "Host deploy script (/usr/local/sbin/deploy-pact.sh) for repeatable cutovers.",
        "Explicit rule: never casually recreate/remove the Mongo volume during app releases.",
      ],
    },
    techSlugs: ["nextjs", "typescript", "nodejs", "mongodb", "docker", "aws"],
  },
  {
    slug: "wingrid-crm",
    title: "WinGrid CRM",
    tagline: "Multi-org sales CRM with production blue-green releases",
    summary:
      "A sales CRM product of its own — leads, opportunities, tasks, analytics, audit, CSV import — released through the UGSOT AWS spine with ECR, SSM, Nginx blue-green, health gates, deploy locks, and disk floors.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    category: "B2B & Sales",
    audience: "Sales orgs needing role-aware CRM with safe production cutovers",
    role: "Product + CI/CD owner · CRM surface and blue-green pipeline",
    featured: true,
    status: "Production",
    stack: ["Next.js", "TypeScript", "Tailwind", "Docker", "ECR", "SSM", "Nginx"],
    highlights: [
      "Org admin / manager / executive / super-admin role surfaces",
      "Kanban opportunities, bulk lead ops, saved views, CSV import",
      "Blue-green deploy with /health gates, lock, and disk floor",
      "ECR + SSM — no SSH from GitHub Actions into production",
    ],
    features: [
      "Multi-org workspaces with super-admin control",
      "Role-aware dashboards for org admin, manager, and executive",
      "Leads with bulk operations, saved views, and CSV import",
      "Kanban opportunities pipeline",
      "Tasks, accounts, and settings surfaces",
      "Analytics funnel views",
      "Audit log for sensitive workspace actions",
      "Permission matrix and honest integrations page (no fake “connected” states)",
      "/health endpoint used as the blue-green gate",
    ],
    problem:
      "Sales teams need CRM that respects org boundaries — and releases that do not take the domain down while a new container boots.",
    contribution: [
      "Implemented the CRM product surface end to end across roles and modules.",
      "Wired production releases through GitHub Actions → OIDC → ECR → SSM.",
      "Shipped blue-green: inactive port, health checks, Nginx switch, rollback retention, deploy lock, disk gate.",
    ],
    impact: [
      "Production CRM on wingrid.ugsot.com with a real cutover story.",
      "Deploy evidence in host logs — image pull, health pass, upstream switch, monitoring window.",
      "CI/CD pattern reused as the reference for neighboring UGSOT apps.",
    ],
    technicalDepth: [
      "Next.js App Router + Tailwind design system for role-aware UX.",
      "Versioned ECR images with EC2 instance-role pulls.",
      "30 health attempts / 2s interval, 5-minute post-cutover watch, 30-minute previous-version keep, ≥2GB free disk.",
    ],
    devops: {
      method: "GitHub Actions → OIDC → ECR → SSM → blue-green on EC2",
      bullets: [
        "wingrid_registry in ap-south-1; versioned tags instead of latest-only ambiguity.",
        "SSM SendCommand runs /usr/local/sbin/deploy-wingrid.sh — no SSH from CI.",
        "Nginx flips between active/inactive ports after /health returns 200.",
        "Deploy lock + disk floor + retention window baked into the host script.",
      ],
    },
    techSlugs: ["nextjs", "typescript", "tailwind", "docker", "aws"],
  },
  {
    slug: "citrus-pm",
    title: "Citrus",
    tagline: "Internal product stack with repository-scoped ECR releases",
    summary:
      "Separate internal product line on Next.js + MongoDB + Supabase — health APIs, CRUD foundations, and a dedicated ECR + host deploy script so Citrus credentials and cutovers stay isolated from WinGrid/PACT.",
    org: "upGrad School of Technology",
    period: "2025",
    category: "B2B & Sales",
    audience: "Internal teams spinning up product workflows without reinventing auth/deploy",
    role: "Product scaffold + isolated CI/CD owner",
    status: "Production",
    stack: ["Next.js", "MongoDB", "Supabase", "Tailwind", "Docker", "ECR"],
    highlights: [
      "App Router health + CRUD API foundation",
      "Mongo + Supabase dual-client setup",
      "Dedicated citrus_registry and deploy script",
      "IAM scoped to Citrus registry and target instance",
    ],
    features: [
      "App Router API routes for health checks",
      "CRUD demo modules as internal product foundation",
      "Mongo client patterns with connection caching for dev",
      "Browser / server / admin Supabase clients",
      "Clear 503 env failure messages when misconfigured",
      "Docker Compose local parity",
      "citrus.ugsot.com-oriented release path",
    ],
    problem:
      "Internal tools die when every repo reinvents auth, DB clients, and deploy. Citrus needed its own stack and its own AWS identity — not a shared snowflake with neighboring apps.",
    contribution: [
      "Structured the product stack: API routes, clients, types, Compose.",
      "Made misconfiguration loud with explicit health/env failures.",
      "Stood up ECR + host script deployment with repository- and instance-scoped IAM.",
    ],
    impact: [
      "Faster internal feature starts with shared conventions.",
      "Releases stay isolated from WinGrid/PACT blast radius.",
    ],
    technicalDepth: [
      "Dual data-client architecture (Mongo + Supabase) with explicit boundaries.",
      "Least-privilege deploy trust for one registry and one EC2 target.",
    ],
    devops: {
      method: "ECR + host deploy script · scoped IAM",
      bullets: [
        "citrus_registry with dedicated /usr/local/sbin/deploy-citrus.sh.",
        "OIDC/IAM trust designed to restrict access to the Citrus repository and instance.",
        "Same UGSOT spine, different blast radius — intentional segmentation.",
      ],
    },
    techSlugs: ["nextjs", "mongodb", "tailwind", "docker", "aws"],
  },
  {
    slug: "lms-platform",
    title: "LMS Platform",
    tagline: "Course publishing, video, and learning modules for the institute",
    summary:
      "Dedicated learning product where admins publish courses and media into controlled cloud storage — including ICPC-related tracks — separate from the admin desk and partner ops.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    category: "EdTech Platform",
    audience: "Institute admins and students in program learning tracks",
    role: "Full-stack contributor · content flows + S3 delivery",
    status: "Production",
    stack: ["Next.js", "Node.js", "AWS S3", "MongoDB", "Docker"],
    highlights: [
      "Course upload and content management workflows",
      "Secure video/course storage patterns on S3",
      "Admin publish path instead of Slack + Drive",
      "Docker Compose environments for team delivery",
    ],
    features: [
      "Course and module publishing workflows",
      "Video/course asset upload into S3-backed storage",
      "Access-controlled content delivery",
      "Admin surfaces for learning-track management",
      "ICPC-related learning track support",
      "Student-facing learning modules tied to institute programs",
      "Operational scripts for environment parity",
    ],
    problem:
      "Course assets and videos were passed around outside the product. Publishing needed access control and a durable storage story of its own.",
    contribution: [
      "Built and maintained LMS frontend/backend pieces for course and content flows.",
      "Implemented S3-backed storage patterns with access kept under control.",
      "Owned dockerized environments and operational scripts for team delivery.",
    ],
    impact: [
      "Admins publish from the product instead of Slack + Drive roulette.",
      "Students get a coherent learning surface tied to institute programs.",
    ],
    technicalDepth: [
      "Split frontend/backend with Compose orchestration.",
      "Cloud object storage for large media with controlled access.",
    ],
    devops: {
      method: "Docker Compose + S3 media path",
      bullets: [
        "Compose stacks for local/prod-shaped parity.",
        "S3 as the durable media plane — not git or chat attachments.",
        "Aligned with the wider AWS CI/CD and uptime goals (~99% critical paths).",
      ],
    },
    techSlugs: ["nextjs", "nodejs", "aws", "mongodb", "docker"],
  },
  {
    slug: "ugsot-admin",
    title: "uGSOT Admin Portal",
    tagline: "Counselors and admins: students, exams, downloads, day-to-day ops",
    summary:
      "Internal operations desk — a different product from LMS — for counsellor data flows, entrance exam dates, heavy downloads, JWT/RBAC, and Dockerized releases.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    category: "EdTech Platform",
    audience: "Counselors and institute admins running daily operations",
    role: "Product engineer · ops modules + download architecture + deploy",
    status: "Production",
    stack: ["React", "Node.js", "Express", "JWT", "Docker"],
    highlights: [
      "Role-aware operational modules for counselors and admins",
      "Download optimization for heavy operational assets",
      "JWT/RBAC boundaries for internal tooling",
      "Docker + runbooks for repeatable releases",
    ],
    features: [
      "Counsellor data workflows",
      "Student operational records and day-to-day admin modules",
      "Entrance exam date management",
      "Heavy asset download architecture",
      "JWT authentication with role-based access",
      "Internal desks separated from student LMS/assessment surfaces",
      "Deployment guides for the ops portal",
    ],
    problem:
      "Institute staff needed one place for students, exam scheduling, and operational work with clear access boundaries — without turning LMS into an admin dumping ground.",
    contribution: [
      "Shipped admin portal modules and counsellor data flow documentation.",
      "Designed download architecture and optimization for large operational assets.",
      "Hardened the Docker + runbook deploy story for repeatable releases.",
    ],
    impact: [
      "Daily operations sit in one desk instead of fragmented tools.",
      "Faster, more reliable downloads under real counsellor load.",
    ],
    technicalDepth: [
      "JWT/RBAC patterns for internal tooling.",
      "Performance work on download paths that matter at campus scale.",
    ],
    devops: {
      method: "Docker + deployment runbooks",
      bullets: [
        "Containerized admin portal releases.",
        "Runbooks so counsellor-facing cutovers are repeatable.",
        "Download path performance treated as an ops requirement, not a nice-to-have.",
      ],
    },
    techSlugs: ["react", "nodejs", "aws", "docker"],
  },
  {
    slug: "online-sot",
    title: "Online SOT & Catalyst",
    tagline: "Production + staging institute surfaces on EC2 with Nginx routing",
    summary:
      "Platform delivery for Online SOT (sot.upgrad.com) and Catalyst staging (ct.ugsot.com) — Docker on EC2, Nginx reverse proxy, HTTPS, path-aware Catalyst routing, and scripted releases on the shared UGSOT spine.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    category: "Cloud Delivery",
    audience: "Students and staff on Online SOT; internal staging on Catalyst",
    role: "Platform / DevOps engineer · hosts, proxy, CI/CD scripts",
    featured: true,
    status: "Production",
    stack: ["Docker", "Nginx", "EC2", "ECR", "Certbot", "GitHub Actions"],
    highlights: [
      "Production Online SOT and Catalyst staging as separate hosts/surfaces",
      "Nginx reverse proxy with HTTPS via Let’s Encrypt",
      "Path-aware /catalyst routing with separate API upstreams",
      "Scripted deploy-online-sot path on the AWS spine",
    ],
    features: [
      "Production Online SOT application hosting on EC2",
      "Catalyst staging environment on a dedicated host/domain",
      "Nginx vhost routing for public HTTPS domains",
      "HTTP → HTTPS redirects and certificate renewal path",
      "Catalyst base-path retention with backend API routing",
      "Private VPC communication patterns with sibling services (e.g. FDE)",
      "Environment-variable based app config on host",
      "SSM-ready instance posture for remote deploy commands",
    ],
    problem:
      "Institute web surfaces need stable public domains, staging that mirrors production routing quirks, and releases that do not depend on SSH-from-laptop folklore.",
    contribution: [
      "Owned EC2 + Docker + Nginx delivery for Online SOT and Catalyst staging.",
      "Configured path-aware Catalyst routing and certificate/HTTPS posture.",
      "Aligned hosts to the Actions → ECR/SSM deploy contract used across UGSOT.",
    ],
    impact: [
      "Students and staff hit stable HTTPS domains instead of ad-hoc ports.",
      "Staging can exercise Catalyst’s /catalyst base path before production risk.",
      "Private EC2-to-EC2 paths keep backend health checks off the public internet where intended.",
    ],
    technicalDepth: [
      "Host Nginx preferred over a proxy container so reverse-proxy lifecycle stays independent of app containers.",
      "Let’s Encrypt path verified for sot.upgrad.com certificate material.",
      "Security-group restricted private communication between SOT and backend peers.",
    ],
    devops: {
      method: "EC2 + Docker + Nginx + Certbot · scripted releases",
      bullets: [
        "/usr/local/sbin/deploy-online-sot.sh for production-shaped cutovers.",
        "catalyst_registry / Docker Compose staging patterns for ct.ugsot.com.",
        "SSM agent posture so GitHub Actions can orchestrate without SSH.",
      ],
    },
    techSlugs: ["docker", "aws", "nodejs"],
  },
  {
    slug: "iaib-platform",
    title: "IAIB Platform",
    tagline: "Multi-service API + web release with blue-green ports",
    summary:
      "Internal/SOT-integrated platform deployed as separate API and web images — blue/green ports, /api/v1/health gates, ECR promotion, and SSM-driven host scripts on the UGSOT AWS contract.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    category: "Cloud Delivery",
    audience: "Internal SOT-integrated operators and services",
    role: "CI/CD + platform engineer · dual-image blue-green",
    status: "Production",
    stack: ["Docker", "ECR", "SSM", "EC2", "Nginx", "GitHub Actions"],
    highlights: [
      "Separate api-${TAG} and web-${TAG} images",
      "Blue/green ports for API and web",
      "Health-gated cutovers on /api/v1/health",
      "OIDC → ECR → SSM without long-lived AWS keys in GitHub",
    ],
    features: [
      "Dual-service release: API and web promoted together by tag",
      "Blue environment ports (API 5000 / Web 3000) vs green (5100 / 3100)",
      "Health endpoint contract for cutover decisions",
      "Versioned image tags for audit and rollback",
      "Host deploy automation via SSM RunShellScript",
      "Instance profile for ECR pull; pipeline role for push + SendCommand",
      "Nginx upstream switch after healthy standby boot",
    ],
    problem:
      "A multi-service app cannot share a single “latest” container story. API and web need coordinated tags, separate ports, and a cutover that fails closed when health checks miss.",
    contribution: [
      "Designed the dual-image ECR promotion model (api-TAG / web-TAG).",
      "Implemented blue-green port pairs and health-gated Nginx switching.",
      "Split IAM: GitHub OIDC role vs EC2-ECR-Pull-Role style instance profile.",
    ],
    impact: [
      "Releases identify exactly which API and web build are live.",
      "Failed health checks abort before public traffic moves.",
      "Pattern became a reference for other UGSOT multi-service apps.",
    ],
    technicalDepth: [
      "Image-tag immutability and AES256 encryption discussed/verified on the IAIB registry.",
      "STS temporary credentials via GitHub OIDC trust scoped to the repository.",
      "Rollback = previous tag on the standby ports, not archaeology on the host.",
    ],
    devops: {
      method: "Actions → OIDC → ECR → SSM · dual-image blue-green",
      bullets: [
        "iaib_registry with versioned api/web images.",
        "SSM SendCommand triggers the host deploy script on the target instance.",
        "Health must return HTTP 200 before Nginx points production at the new pair.",
      ],
    },
    techSlugs: ["docker", "aws"],
  },
  {
    slug: "cloudfront-delivery",
    title: "Asset Optimization & CloudFront Delivery",
    tagline: "S3 origin + CloudFront so campus traffic does not melt origin",
    summary:
      "CDN productized for campus/product assets: optimize, store on S3, distribute through CloudFront — wired into the same CI/CD and uptime discipline as the application fleet.",
    org: "upGrad School of Technology",
    period: "2025 – Now",
    category: "Cloud Delivery",
    audience: "Students and counselors downloading heavy assets concurrently",
    role: "Cloud delivery owner · S3/CloudFront + ops alignment",
    status: "Production",
    stack: ["AWS CloudFront", "S3", "CI/CD", "Node.js"],
    highlights: [
      "CloudFront in front of S3 for heavy assets",
      "Origin protected under concurrent load",
      "Tied to ~99% uptime and CI/CD goals",
      "Feeds admin download architecture thinking",
    ],
    features: [
      "Asset optimization path before distribution",
      "S3 as durable origin for product/campus media",
      "CloudFront distribution for global/edge delivery",
      "Cache/origin design to reduce origin hammering",
      "Integration with admin download architecture",
      "Operational alignment with deploy/uptime practices",
    ],
    problem:
      "Origin-direct delivery burns latency and cost when students and counselors hit downloads together. Assets need a CDN contract, not hope.",
    contribution: [
      "Designed S3 + CloudFront distribution for product/campus assets.",
      "Tied delivery into deploy and ops practices instead of treating CDN as an afterthought.",
      "Carried the same performance mindset into admin download architecture.",
    ],
    impact: [
      "Faster asset delivery under concurrent load.",
      "Supports the wider 30–40% API response improvement workstream.",
    ],
    technicalDepth: [
      "CDN caching behavior and origin design on AWS.",
      "Delivery paired with CI/CD and uptime ownership.",
    ],
    devops: {
      method: "S3 + CloudFront on the AWS delivery plane",
      bullets: [
        "CDN as a first-class production dependency, not a later optimization ticket.",
        "Aligned with the fleet CI/CD and uptime targets.",
        "Complements EC2 app deploys instead of replacing them.",
      ],
    },
    techSlugs: ["aws", "nodejs", "docker"],
  },
  {
    slug: "vit-ap-website",
    title: "VIT-AP University Website",
    tagline: "Official university site — Next.js, inaugurated in production",
    summary:
      "Institutional public website — a different class of product from internal EdTech tools. Responsive UI, feature delivery, stack modernization, and production performance under real university traffic.",
    org: "VIT-AP University",
    period: "Sep 2023 – Dec 2024",
    category: "Institutional",
    audience: "Prospective students, faculty, and the public",
    role: "Next.js developer · features + production performance",
    featured: true,
    status: "Live",
    links: [{ label: "vitap.ac.in", href: "https://www.vitap.ac.in/" }],
    stack: ["Next.js", "React", "TypeScript"],
    highlights: [
      "Official launch inaugurated by the Chancellor",
      "Responsive, accessible interfaces from UI/UX designs",
      "Feature work across programs, research, events surfaces",
      "Production deployments and performance optimization",
    ],
    features: [
      "Production-ready responsive page assembly from design",
      "Feature modules across institutional content surfaces",
      "Accessibility-minded UI across devices",
      "Stack modernization contributions",
      "Production performance passes under public traffic",
      "Ongoing maintenance and feature integration",
    ],
    problem:
      "A university site is a high-traffic public surface. It must stay fast, accessible, and maintainable across many stakeholders.",
    contribution: [
      "Translated designs into production-ready Next.js interfaces.",
      "Built and integrated new website features across devices.",
      "Collaborated on tech stack modernization and production performance.",
    ],
    impact: [
      "Public portal for programs, research, events, and student resources.",
      "Real production ownership early — not sandbox apps.",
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
      "Personal/side product for small businesses: professional invoices, team management, and employee onboarding document workflows — separate from UGSOT production systems.",
    org: "Side / product",
    period: "2024 – 2025",
    category: "Founder Product",
    audience: "Small teams that still chase invoices across email",
    role: "Full-stack builder",
    kind: "personal",
    status: "Shipped",
    stack: ["React", "Node.js", "MongoDB"],
    highlights: [
      "Create, manage, and share professional invoices",
      "Team and onboarding document workflows",
      "UX aimed at non-technical operators",
    ],
    features: [
      "Invoice create / manage / share flows",
      "Team management for document-centric work",
      "Employee onboarding paperwork workflows",
      "Responsive UI for operators who are not engineers",
      "Backend integrations for sharing and management",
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
    slug: "sih-2024",
    title: "Smart India Hackathon 2024",
    tagline: "National finals champions — led the team to ship under pressure",
    summary:
      "Recognition story, not a product line: team lead for a SIH 2024 winning solution — concept, implementation, demo under brutal deadlines, then coaching the next cohort.",
    org: "Smart India Hackathon",
    period: "2024",
    category: "Recognition",
    audience: "Judges, teammates, and SIH aspirants",
    role: "Team lead · product narrative + critical implementation",
    featured: true,
    status: "Winner",
    stack: ["Full-stack", "Rapid prototyping", "Team leadership"],
    highlights: [
      "SIH 2024 Finals champions",
      "Led teammates through concept → implementation → demo",
      "Hosted “Road to Victory” sessions for SIH 2025 aspirants",
    ],
    features: [
      "Problem selection and solution framing under time pressure",
      "Architecture and critical path implementation",
      "Demo reliability as a first-class concern",
      "Presentation narrative judges could follow",
      "Public coaching webinars for the next cohort",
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

export function getProjectKind(project: Project): ProjectKind {
  return project.kind ?? "work";
}

export function getWorkProjects() {
  return projects.filter((p) => getProjectKind(p) === "work");
}

export function getPersonalProjects() {
  return projects.filter((p) => getProjectKind(p) === "personal");
}

export function getFeaturedProjects(kind: ProjectKind = "work") {
  return projects.filter((p) => p.featured && getProjectKind(p) === kind);
}

export function getProjectsByCategory(category: ProjectCategory, kind: ProjectKind = "work") {
  return projects.filter((p) => p.category === category && getProjectKind(p) === kind);
}

export function getWorkCategories() {
  return projectCategories.filter((category) =>
    projects.some((p) => p.category === category && getProjectKind(p) === "work"),
  );
}
