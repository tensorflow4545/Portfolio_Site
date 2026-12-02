import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import {
  appsDeployed,
  blueGreenStory,
  contributions,
  devopsPage,
  devopsPillars,
  nextPriorities,
  pipelineFlow,
  stackMap,
} from "@/content/devops";

export const metadata: Metadata = {
  title: "DevOps & Cloud",
  description:
    "Developer + DevOps: Anshul Ojha's AWS CI/CD platform for UGSOT — GitHub Actions, OIDC, ECR, SSM, EC2 blue-green deploys, CloudFront, and Lambda idempotency.",
};

export default function DevOpsPage() {
  return (
    <>
      <section className="section grid-fade overflow-hidden">
        <div className="container-page">
          <p className="eyebrow rise">{devopsPage.eyebrow}</p>
          <h1 className="display rise rise-delay-1 mt-4 max-w-4xl text-[clamp(2.4rem,6.5vw,4.2rem)]">
            {devopsPage.title}
          </h1>
          <p className="rise rise-delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)]">
            {devopsPage.lead}
          </p>
          <p className="rise rise-delay-3 mt-4 max-w-2xl leading-relaxed text-[var(--text-muted)]">
            {devopsPage.pitch}
          </p>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {devopsPage.metrics.map((metric) => (
              <div key={metric.label} className="card p-5">
                <p className="font-serif text-2xl text-[var(--accent)]">{metric.value}</p>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--line)]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Release spine"
            title="GitHub Actions → OIDC → ECR → SSM → EC2"
            description="Build and orchestration stay in CI. Images live in ECR. Production pulls and cutovers happen on the host through Systems Manager — not SSH from a workflow."
          />

          <div className="mt-10 grid gap-3">
            {pipelineFlow.map((item) => (
              <div
                key={item.step}
                className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:gap-6"
              >
                <p className="font-mono text-sm text-[var(--accent)]">{item.step}</p>
                <div>
                  <h2 className="font-serif text-xl">{item.title}</h2>
                  <p className="mt-2 text-[var(--text-muted)] leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 overflow-x-auto rounded-[var(--radius)] border border-[var(--line)]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[var(--bg-elevated)] text-[var(--text-faint)]">
                <tr>
                  <th className="px-4 py-3 font-medium">Layer</th>
                  <th className="px-4 py-3 font-medium">What I run there</th>
                </tr>
              </thead>
              <tbody>
                {stackMap.map((row) => (
                  <tr key={row.layer} className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 font-medium">{row.layer}</td>
                    <td className="px-4 py-3 text-[var(--text-muted)]">{row.items.join(" · ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--line)]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Blue-green"
            title={blueGreenStory.title}
            description={blueGreenStory.body}
          />

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {blueGreenStory.safeguards.map((item) => (
              <div key={item.label} className="card p-5">
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-faint)]">
                  {item.label}
                </p>
                <p className="mt-2 font-serif text-xl text-[var(--accent)]">{item.value}</p>
              </div>
            ))}
          </div>

          <ol className="mt-8 grid gap-3 md:grid-cols-2">
            {blueGreenStory.steps.map((step, index) => (
              <li key={step} className="card p-5">
                <p className="font-mono text-sm text-[var(--accent)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-[var(--text-muted)] leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section border-t border-[var(--line)]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Fleet"
            title="Apps I put on this spine"
            description="Same architectural contract, different registries and host scripts — so each product can release without reinventing AWS auth and cutover logic."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {appsDeployed.map((app) => (
              <Link key={app.name} href={app.href} className="card card-hover block p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-serif text-2xl">{app.name}</h2>
                  <span className="chip">{app.method}</span>
                </div>
                <p className="mt-3 text-[var(--text-muted)] leading-relaxed">{app.detail}</p>
                <p className="mt-4 text-sm font-medium text-[var(--accent)]">
                  Open product case study →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--line)]">
        <div className="container-page">
          <SectionHeading
            eyebrow="How I work infrastructure"
            title="Deploy is part of the product brief."
            description="I treat CI/CD, identity, disk, and rollback the same way I treat auth and queues — as ownership, not a ticket for someone else later."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {devopsPillars.map((pillar) => (
              <div key={pillar.title} className="card p-6">
                <h2 className="font-serif text-2xl">{pillar.title}</h2>
                <p className="mt-3 text-[var(--text-muted)] leading-relaxed">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--line)]">
        <div className="container-page grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="min-w-0">
            <SectionHeading
              eyebrow="Contributions"
              title="What I actually did"
              description="Not a wishlist. Patterns I designed, scripts I ran, and cutovers that completed with health checks and monitoring windows."
            />
            <ul className="mt-8 space-y-4">
              {contributions.map((item) => (
                <li key={item} className="flex gap-3 text-[var(--text-muted)] leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card min-w-0 p-5 sm:p-6">
            <p className="eyebrow">Next leverage</p>
            <h2 className="mt-3 font-serif text-2xl">Where I would push next</h2>
            <div className="mt-6 space-y-5">
              {nextPriorities.map((item) => (
                <div key={item.title}>
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--line)]">
        <div className="container-page">
          <div className="card overflow-hidden p-6 sm:p-8 md:p-12">
            <p className="eyebrow">Hire the hybrid</p>
            <h2 className="section-title max-w-3xl">
              Developer who ships features. DevOps engineer who keeps them up.
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--text-muted)] leading-relaxed">
              If your team needs someone who can own a product surface and the AWS release path behind it —
              blue-green, OIDC, ECR, SSM, CloudFront, Lambda discipline — that is the seat I am built for.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#work" className="btn btn-primary">
                Product case studies
              </Link>
              <Link href="/tech/aws" className="btn btn-ghost">
                AWS depth
              </Link>
              <Link href="/writing" className="btn btn-ghost">
                Lambda writing
              </Link>
              <Link href="/work/routelint" className="btn btn-ghost">
                RouteLint deploy split
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
