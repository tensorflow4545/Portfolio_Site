export const devopsPage = {
  eyebrow: "DevOps + product engineering",
  title: "I do not hand features over a wall. I own the path to production.",
  lead:
    "At upGrad School of Technology I built a reusable AWS deployment platform for the UGSOT ecosystem — GitHub Actions, OIDC, ECR, SSM, EC2, Docker, Nginx, and blue-green cutovers — while still shipping the product code those pipelines release.",
  pitch:
    "Hire me when you need an engineer who can write the Next.js/Node surface and also make Friday deploys boring: versioned images, remote orchestration without SSH, health-gated traffic switches, and rollback windows that actually exist.",
  metrics: [
    { value: "40–50%", label: "Faster deploys after AWS CI/CD work" },
    { value: "~99%", label: "Uptime target held on critical paths" },
    { value: "Blue/green", label: "Live cutovers with health gates + rollback window" },
    { value: "OIDC", label: "No long-lived AWS keys in GitHub Secrets" },
  ],
} as const;

export const pipelineFlow = [
  {
    step: "01",
    title: "GitHub Actions",
    body: "Push or merge to the deploy branch triggers checkout, Docker build, and versioned image tagging — not a manual zip-and-hope release.",
  },
  {
    step: "02",
    title: "IAM via GitHub OIDC",
    body: "Temporary STS credentials through role assumption. Trust is scoped to audience and the specific repository so an unrelated repo cannot assume the deploy role.",
  },
  {
    step: "03",
    title: "Amazon ECR",
    body: "Private registries per application. Images are tagged by build, not only latest — so you can audit, roll back, and know exactly what is running.",
  },
  {
    step: "04",
    title: "Systems Manager",
    body: "SSM SendCommand runs the host deploy script on EC2. GitHub never needs SSH into production for a release.",
  },
  {
    step: "05",
    title: "EC2 + Docker + Nginx",
    body: "Instance role pulls from ECR. Containers come up on the inactive blue/green port. Nginx reloads to the healthy upstream over HTTPS.",
  },
] as const;

export const devopsPillars = [
  {
    title: "Reusable platform, not one-off scripts",
    body: "Same architectural spine across WinGrid, PACT, Citrus, Online SOT / Catalyst, IAIB, and sibling UGSOT apps: Actions → OIDC → ECR → SSM → EC2 → Docker → Nginx → Certbot.",
  },
  {
    title: "Blue-green that has been run for real",
    body: "Inactive environment comes up beside production, passes health checks, Nginx switches upstream, monitoring window holds, previous version stays for rollback — then cleanup respects the retention policy.",
  },
  {
    title: "Least-privilege identity split",
    body: "GitHub’s IAM role can push images and send SSM commands. The EC2 instance profile can pull images and talk to SSM. Neither gets the other’s job.",
  },
  {
    title: "Serverless with adult supervision",
    body: "Lambda + S3 upload paths with SQS buffering and a DynamoDB ledger keyed on ETag — because AWS will deliver twice and your side effects must stay safe.",
  },
  {
    title: "Split runtimes when serverless lies",
    body: "RouteLint’s Playwright worker cannot live inside a short Vercel function. Control plane on Vercel, always-on Chromium worker, shared Postgres + Redis — architecture matched to constraints.",
  },
  {
    title: "Ops that survive the next release",
    body: "Deploy locks, disk-space gates, retention windows, ECR lifecycle thinking, and Docker cleanup that does not prune persistent volumes holding production data.",
  },
] as const;

export const appsDeployed = [
  {
    name: "WinGrid CRM",
    href: "/work/wingrid-crm",
    method: "ECR + SSM + blue-green",
    detail: "Dedicated registry, /health gates, Nginx switch between active/inactive ports, deploy lock + disk floor before cutover.",
  },
  {
    name: "IAIB Platform",
    href: "/work/iaib-platform",
    method: "ECR + SSM + blue-green design",
    detail: "Separate API and web images with distinct blue/green ports and /api/v1/health validation before traffic moves.",
  },
  {
    name: "Online SOT & Catalyst",
    href: "/work/online-sot",
    method: "Docker + Nginx on EC2",
    detail: "Production and staging hosts with reverse-proxy routing — including path-aware Catalyst staging.",
  },
  {
    name: "PACT",
    href: "/work/b2b-pact",
    method: "Docker Compose + ECR path",
    detail: "API + web release flow that preserves the existing MongoDB volume so deploys never casually wipe persistence.",
  },
  {
    name: "Citrus",
    href: "/work/citrus-pm",
    method: "ECR + deploy script",
    detail: "Repository-scoped IAM and a dedicated host script so releases stay isolated from neighboring apps.",
  },
  {
    name: "Asset delivery",
    href: "/work/cloudfront-delivery",
    method: "S3 + CloudFront",
    detail: "CDN-backed distribution for heavy campus/product assets so origin is not the bottleneck under concurrent load.",
  },
] as const;

export const blueGreenStory = {
  title: "Blue-green is a product feature",
  body: "For selected UGSOT apps I refuse the stop-the-world restart. The new container boots on the inactive port, health checks must pass, Nginx flips upstream, then a monitoring window keeps the previous version around for rollback.",
  safeguards: [
    { label: "Health attempts", value: "30 × 2s" },
    { label: "Post-cutover watch", value: "5 minutes" },
    { label: "Previous version keep", value: "30 minutes" },
    { label: "Disk floor", value: "≥ 2 GB free" },
    { label: "Concurrency", value: "Deploy lock file" },
    { label: "Evidence", value: "Host deploy logs" },
  ],
  steps: [
    "Detect the active environment and target the inactive one.",
    "Pull the versioned image from ECR with the instance role.",
    "Start the new container on the standby port.",
    "Hit the health endpoint until it returns 200 — or abort.",
    "Rewrite Nginx upstream and reload without dropping the domain.",
    "Monitor, retain the old container for the rollback window, then clean up on policy.",
  ],
} as const;

export const stackMap = [
  { layer: "Source & CI", items: ["GitHub", "GitHub Actions", "Docker build + tag"] },
  { layer: "Identity", items: ["IAM roles", "GitHub OIDC", "STS temporary creds"] },
  { layer: "Artifacts", items: ["Amazon ECR", "Immutable tags", "Lifecycle retention"] },
  { layer: "Orchestration", items: ["AWS Systems Manager", "Host deploy scripts", "SendCommand"] },
  { layer: "Runtime", items: ["Amazon EC2", "Docker / Compose", "Instance profiles"] },
  { layer: "Edge", items: ["Nginx", "Certbot / Let’s Encrypt", "HTTPS redirects"] },
  { layer: "Delivery & compute", items: ["S3", "CloudFront", "Lambda + SQS + DynamoDB"] },
] as const;

export const contributions = [
  "Designed and operated the UGSOT GitHub → AWS release spine so multiple apps share one deploy pattern instead of snowflake SSH rituals.",
  "Stood up per-app ECR repositories and versioned image promotion so rollbacks are a tag choice, not archaeology.",
  "Replaced SSH-from-CI habits with SSM-driven host scripts — locks, logs, health checks, and disk gates included.",
  "Shipped blue-green cutovers for CRM and multi-service apps with Nginx upstream switching after real health probes.",
  "Split IAM intentionally: pipeline role for push + SendCommand, instance profile for pull + SSM agent.",
  "Hardened day-2 ops: Docker disk pressure, ECR retention discussions, private EC2-to-EC2 paths, and Compose volume preservation for databases.",
  "Wrote publicly about Lambda failure modes and idempotency so the serverless story matches production, not demos.",
] as const;

export const nextPriorities = [
  {
    title: "Disk & image hygiene",
    body: "Standardize Docker prune policies on every host and keep ECR retention aligned with the blue-green rollback window.",
  },
  {
    title: "Centralized monitoring",
    body: "CloudWatch metrics and alarms for disk, SSM failures, and application health — because green CI is not green production.",
  },
  {
    title: "Secrets out of .env drift",
    body: "Move toward Parameter Store / Secrets Manager so hosts stop being the only source of truth for credentials.",
  },
] as const;
