export type Article = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  href: string;
  type: "deep-dive" | "engineering-note" | "product";
};

export const articles: Article[] = [
  {
    slug: "pnpm-content-addressable-store",
    title: "How pnpm installs without copying everything",
    summary:
      "Content-addressable store, hard links, strict symlinked node_modules — why pnpm’s layout is stricter than npm’s hoist, and what breaks when tools assume a flat tree.",
    date: "2026-11-08",
    tags: ["Node.js", "pnpm", "Tooling"],
    href: "https://www.linkedin.com/posts/anshul-ojha-090a29249_javascript-nodejs-pnpm-activity-7525087473127927809-7XPt",
    type: "deep-dive",
  },
  {
    slug: "seo-geo-answer-engines",
    title: "Ranking on Google ≠ readable to ChatGPT",
    summary:
      "robots.txt blocking GPTBot, JS-only content, missing llms.txt — why classic SEO tools miss GEO, and how RouteLint’s free check returns pass/warn/fail rows.",
    date: "2026-11-01",
    tags: ["SEO", "GEO", "RouteLint"],
    href: "https://www.linkedin.com/posts/anshul-ojha-090a29249_free-seo-and-geo-site-check-routelint-activity-7522722917835599872-Eky4",
    type: "product",
  },
  {
    slug: "lambda-idempotency-sqs",
    title: "When the same profile picture gets processed twice",
    summary:
      "S3 → Lambda is not exactly-once. SQS buffering, DLQs, and a DynamoDB ledger keyed on ETag — production idempotency without pretending duplicates never happen.",
    date: "2026-10-17",
    tags: ["AWS", "Lambda", "SQS", "DynamoDB"],
    href: "https://www.linkedin.com/posts/anshul-ojha-090a29249_aws-serverless-awslambda-activity-7517280143829184512-2R0w",
    type: "deep-dive",
  },
  {
    slug: "playwright-flow-automation",
    title: "Automating signup → email verify → order with Playwright",
    summary:
      "What broke was not the happy path — it was renamed buttons and brittle selectors. Stable selectors, fallbacks, screenshots, and defender-side CAPTCHA thinking.",
    date: "2026-10-20",
    tags: ["Playwright", "Python", "Automation"],
    href: "https://www.linkedin.com/posts/anshul-ojha-090a29249_automation-playwright-python-activity-7518335122920718336-EX6n",
    type: "engineering-note",
  },
  {
    slug: "aws-lambda-by-building",
    title: "AWS Lambda explained by actually building a service",
    summary:
      "Memory is secretly CPU. Silent double-runs. Autoscaling that melts your database. Sync vs async vs poll. When Lambda is the wrong answer — from a real upload flow.",
    date: "2026-09-17",
    tags: ["AWS", "Lambda", "Serverless"],
    href: "https://www.linkedin.com/posts/anshul-ojha-090a29249_aws-lambda-explained-by-actually-building-activity-7506333457556353024-fzpe",
    type: "deep-dive",
  },
  {
    slug: "http-query-method",
    title: "HTTP QUERY: the method POST /search was waiting for",
    summary:
      "Why GET was never enough for complex read bodies, why POST became the workaround, and what QUERY changes for semantically honest REST APIs.",
    date: "2026-07-12",
    tags: ["HTTP", "REST", "API Design"],
    href: "https://www.linkedin.com/posts/anshul-ojha-090a29249_ai-first-btech-in-cse-upgrad-school-of-activity-7482014801284530176-iYw5",
    type: "engineering-note",
  },
  {
    slug: "ai-voice-calling-platform",
    title: "In-house AI voice calling for admissions at scale",
    summary:
      "Reminder campaigns, confirmation tracks, concurrency, retries, conversation intelligence — how we moved outreach from manual dials to orchestrated AI voice.",
    date: "2026-06-23",
    tags: ["Voice AI", "EdTech", "Plivo"],
    href: "https://www.linkedin.com/posts/anshul-ojha-090a29249_edtech-ai-voiceai-activity-7475232173671989248-sKRJ",
    type: "product",
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
