import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "DevOps & Cloud",
  description:
    "Anshul Ojha's DevOps expertise — AWS CI/CD, Lambda + SQS idempotency, Docker workers, CloudFront delivery, Vercel + always-on scan workers.",
};

const pillars = [
  {
    title: "CI/CD that cuts clock time",
    body: "AWS pipelines that reduced deployment time by roughly 40–50% while holding ~99% uptime on critical paths. Deploy is a product feature, not a Friday ritual.",
  },
  {
    title: "Serverless with adult supervision",
    body: "Lambda is easy until duplicates and fan-out hit production. I write and ship the SQS buffer + DynamoDB ledger pattern so side effects stay safe when AWS delivers twice.",
  },
  {
    title: "Split runtimes when serverless lies",
    body: "RouteLint’s Playwright worker cannot live inside a short Vercel function. Control plane on Vercel, Chromium worker always-on, shared Postgres + Redis — architecture matched to constraints.",
  },
  {
    title: "Delivery & caching",
    body: "CloudFront-backed asset distribution and S3 media paths so students and counselors are not hammering origin for every download.",
  },
  {
    title: "Containers as the contract",
    body: "Docker Compose for local parity across B2B, Adya, CRM, Winno, and RouteLint dogfood. Blue-green scripts when a marketing cutover cannot afford a long outage.",
  },
  {
    title: "Security in the pipeline story",
    body: "Ownership proof before scans, redacted evidence, webhook signature verification, CSP headers, rate-limited auth — DevOps includes the blast-radius story.",
  },
];

export default function DevOpsPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="DevOps expertise"
          title="I treat infrastructure as part of the product."
          description="Not a separate ticket queue. The same person who ships the feature also makes sure it deploys, scales without melting the database, and fails closed."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="card p-6">
              <h2 className="font-serif text-2xl">{pillar.title}</h2>
              <p className="mt-3 text-[var(--text-muted)] leading-relaxed">{pillar.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/tech/aws" className="btn btn-primary">
            AWS depth
          </Link>
          <Link href="/tech/docker" className="btn btn-ghost">
            Docker
          </Link>
          <Link href="/work/routelint" className="btn btn-ghost">
            RouteLint deploy split
          </Link>
          <Link href="/writing" className="btn btn-ghost">
            Lambda articles
          </Link>
        </div>
      </div>
    </section>
  );
}
