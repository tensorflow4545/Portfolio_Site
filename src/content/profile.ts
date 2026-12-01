export const profile = {
  name: "Anshul Ojha",
  role: "Software Development Engineer I",
  company: "upGrad School of Technology",
  location: "Bengaluru, India",
  headline: "I ship the product and the pipeline that keeps it alive.",
  subheadline:
    "Developer + DevOps: full-stack AI/EdTech systems with a reusable AWS release spine — GitHub Actions, OIDC, ECR, SSM, blue-green on EC2 — plus RouteLint for API security and SEO/GEO.",
  pitch:
    "Recruiters do not hire slide decks. They hire people who move a metric and own the blast radius. I cut repetitive support by 60%+, shave deploy time by ~40–50%, run blue-green cutovers with health gates, keep critical paths near 99% uptime, and ship features counselors and students use every day.",
  email: "anshulojha1214@gmail.com",
  linkedin: "https://www.linkedin.com/in/anshul-ojha-090a29249",
  github: "https://github.com/tensorflow4545",
  websiteNote:
    "Open to SDE / full-stack / platform / DevOps-hybrid / AI-product roles where one person can own code and production.",
  stats: [
    { value: "2.9+", label: "Years shipping production software" },
    { value: "60%+", label: "Support queries cut by RAG chatbot" },
    { value: "40–50%", label: "Faster deploys via AWS CI/CD" },
    { value: "Blue/green", label: "Health-gated AWS cutovers in production" },
    { value: "SIH", label: "2024 Smart India Hackathon Winner" },
    { value: "99%", label: "Uptime target held on critical paths" },
  ],
  focusAreas: [
    "Developer + DevOps",
    "AI & RAG products",
    "Full-stack Next.js / Node",
    "AWS CI/CD & blue-green",
    "API security tooling",
    "EdTech platforms",
  ],
  aboutLong: [
    "I am a Software Development Engineer (SDE-1) at upGrad School of Technology — and the person who also owns how those systems reach production. Day job product work covers LMS workflows, admin desks, payments, B2B partner ops, and AI-assisted outreach. Alongside that I built the UGSOT AWS deployment spine: GitHub Actions authenticated with OIDC, versioned images in ECR, SSM-driven host scripts, Docker on EC2, Nginx + HTTPS, and blue-green cutovers with real health gates.",
    "That hybrid matters. I do not throw a feature over a wall and hope a separate ops queue notices disk pressure, identity scope, or a failed health check. Deploy locks, rollback windows, instance-role image pulls, and CloudFront-backed asset delivery are part of the same ownership story as the product UI.",
    "Outside the day job I built RouteLint: an API leak scanner that records live UI traffic, replays calls anonymously and as a peer to catch IDOR and unguarded routes, plus a free SEO + GEO check for how sites read to search and answer engines — including a Vercel + always-on worker split when serverless cannot hold Chromium.",
    "Before this role I taught MERN to 500+ learners at DevTown, shipped the VIT-AP University website in Next.js, and led a team to a Smart India Hackathon 2024 win. I write about Lambda, idempotency, pnpm, HTTP QUERY, and production automation — the bugs you hit when traffic and deploys are real.",
  ],
  offering: [
    {
      title: "Product engineer",
      body: "Take a fuzzy brief, ship a usable surface, and keep the API honest. Case studies show ownership end to end — not a ticket halfway through.",
    },
    {
      title: "AI systems builder",
      body: "Closed-context RAG, voice agents, campaign orchestration — measured by fewer tickets and more qualified leads, not demo slides.",
    },
    {
      title: "Developer + DevOps",
      body: "Reusable AWS CI/CD: OIDC, ECR, SSM, EC2 blue-green, Nginx, CloudFront, Lambda with SQS + DynamoDB idempotency. Same engineer who ships the feature ships the release.",
    },
    {
      title: "Security-minded founder energy",
      body: "RouteLint exists because vibe-coded apps ship UI first and forget authz. I build the tooling I wished teams had on day one.",
    },
  ],
} as const;
