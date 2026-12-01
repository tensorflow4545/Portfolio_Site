export const profile = {
  name: "Anshul Ojha",
  role: "Software Development Engineer I",
  company: "upGrad School of Technology",
  location: "Bengaluru, India",
  headline: "I ship AI systems, cloud platforms, and products teams can run.",
  subheadline:
    "Full-stack engineer who owns the path from empty repo to production: RAG chatbots, voice agents, EdTech platforms, CI/CD, and RouteLint — an API security + SEO/GEO product built for vibe-coded apps.",
  pitch:
    "Recruiters do not hire slide decks. They hire people who move a metric. I cut repetitive support by 60%+, shave deploy time by ~40–50%, keep systems near 99% uptime, and ship features counselors and students use every day.",
  email: "anshul.ojha@upgradsot.com",
  linkedin: "https://www.linkedin.com/in/anshul-ojha-090a29249",
  github: "https://github.com/anshulojha-ctrl",
  websiteNote: "Open to SDE / full-stack / platform / AI-product roles where ownership matters.",
  stats: [
    { value: "2.9+", label: "Years shipping production software" },
    { value: "60%+", label: "Support queries cut by RAG chatbot" },
    { value: "40–50%", label: "Faster deploys via AWS CI/CD" },
    { value: "500+", label: "Students taught MERN in live sessions" },
    { value: "SIH", label: "2024 Smart India Hackathon Winner" },
    { value: "99%", label: "Uptime target held on critical paths" },
  ],
  focusAreas: [
    "AI & RAG products",
    "Full-stack Next.js / Node",
    "AWS & DevOps",
    "API security tooling",
    "EdTech platforms",
    "Voice & automation agents",
  ],
  aboutLong: [
    "I am a Software Development Engineer (SDE-1) at upGrad School of Technology. My day job is building the systems students, counselors, and operators actually depend on — assessments, LMS workflows, admin desks, payments, B2B partner ops, and AI-assisted outreach.",
    "Outside the day job I built RouteLint: an API leak scanner that records live UI traffic, replays calls anonymously and as a peer to catch IDOR and unguarded routes, plus a free SEO + GEO check for how sites read to search and answer engines.",
    "Before this role I taught MERN to 500+ learners at DevTown, shipped the VIT-AP University website in Next.js, and led a team to a Smart India Hackathon 2024 win. I write about Lambda, idempotency, pnpm, HTTP QUERY, and production automation — not theory for its own sake, but the bugs you hit when traffic is real.",
    "I care that another engineer can change the system later. Auth, roles, queues, idempotency, ownership proof, redaction, deploy pipelines — the unsexy parts that keep products alive.",
  ],
  offering: [
    {
      title: "Product engineer",
      body: "Take a fuzzy brief, ship a usable surface, and keep the API honest. Case studies below show ownership end to end.",
    },
    {
      title: "AI systems builder",
      body: "Closed-context RAG, voice agents, campaign orchestration — measured by fewer tickets and more qualified leads, not demo slides.",
    },
    {
      title: "Cloud & DevOps owner",
      body: "CI/CD on AWS, Docker, CloudFront delivery, Lambda with SQS + DynamoDB idempotency, blue-green habits when the blast radius is real.",
    },
    {
      title: "Security-minded founder energy",
      body: "RouteLint exists because vibe-coded apps ship UI first and forget authz. I build the tooling I wished teams had on day one.",
    },
  ],
} as const;
