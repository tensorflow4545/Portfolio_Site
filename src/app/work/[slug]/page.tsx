import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjectKind, projects } from "@/content/projects";
import { getTechnology } from "@/content/technologies";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: `${project.tagline} — ${project.role}. ${project.summary}`,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const relatedTech = project.techSlugs
    .map((techSlug) => getTechnology(techSlug))
    .filter(Boolean);

  const kind = getProjectKind(project);
  const relatedProjects = projects
    .filter((p) => p.slug !== project.slug)
    .filter((p) => p.category === project.category || getProjectKind(p) === kind)
    .filter((p) => p.category === project.category)
    .slice(0, 4);

  const siblingProducts = projects
    .filter((p) => p.slug !== project.slug && getProjectKind(p) === "work")
    .filter((p) => p.category !== project.category)
    .slice(0, 3);

  const backHref = kind === "personal" ? "/personal" : "/#work";
  const backLabel = kind === "personal" ? "← Personal work" : "← All work";

  return (
    <article className="section">
      <div className="container-page">
        <Link href={backHref} className="text-sm text-[var(--text-muted)] hover:text-[var(--text)]">
          {backLabel}
        </Link>

        <div className="mt-6 max-w-3xl">
          <div className="flex flex-wrap gap-2">
            <span className="chip !border-[rgba(232,194,122,0.35)] !text-[var(--accent)]">
              {project.category}
            </span>
            <span className="chip">{project.status}</span>
            {kind === "personal" ? (
              <span className="chip !border-[rgba(143,191,159,0.35)] !text-[var(--success)]">
                Personal product
              </span>
            ) : (
              <span className="chip">Standalone product</span>
            )}
          </div>
          <p className="eyebrow mt-5">
            {project.org} · {project.period}
          </p>
          <h1 className="display mt-3 text-[clamp(2rem,7vw,4rem)]">{project.title}</h1>
          <p className="mt-4 text-lg text-[var(--text-muted)] sm:text-xl">{project.tagline}</p>
          <p className="mt-4 leading-relaxed text-[var(--text-muted)]">{project.summary}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="card p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-faint)]">Built for</p>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{project.audience}</p>
            </div>
            <div className="card p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-faint)]">My seat</p>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{project.role}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
          {project.links?.length ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost !py-2"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {project.highlights.map((item) => (
            <div key={item} className="card p-5 text-sm text-[var(--text-muted)]">
              {item}
            </div>
          ))}
        </div>

        <div className="mt-14 grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)]">
          <div className="min-w-0 space-y-12 prose-portfolio">
            <section>
              <h2 className="font-serif text-2xl text-[var(--text)] sm:text-3xl">Why this product exists</h2>
              <p className="mt-4">{project.problem}</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-[var(--text)] sm:text-3xl">Features I worked on</h2>
              <p className="mt-3 text-sm text-[var(--text-faint)]">
                Concrete product surface — not a vague “contributed to the platform” line.
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.features.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-4 text-sm text-[var(--text-muted)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-[var(--text)] sm:text-3xl">What I contributed</h2>
              <ul className="mt-4 space-y-3">
                {project.contribution.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.devops ? (
              <section>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <h2 className="font-serif text-2xl text-[var(--text)] sm:text-3xl">
                    CI/CD & DevOps for this product
                  </h2>
                  <Link href="/devops" className="text-sm font-medium text-[var(--accent)]">
                    Full DevOps spine →
                  </Link>
                </div>
                <p className="mt-3 rounded-2xl border border-[rgba(232,194,122,0.25)] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--text)]">
                  {project.devops.method}
                </p>
                <ul className="mt-4 space-y-3">
                  {project.devops.bullets.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section>
              <h2 className="font-serif text-2xl text-[var(--text)] sm:text-3xl">Impact a recruiter can quote</h2>
              <ul className="mt-4 space-y-3">
                {project.impact.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--success)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-[var(--text)] sm:text-3xl">Technical depth</h2>
              <ul className="mt-4 space-y-3">
                {project.technicalDepth.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-faint)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="min-w-0 space-y-4">
            <div className="card p-5 sm:p-6">
              <h3 className="font-serif text-xl">Technologies used</h3>
              <div className="mt-4 space-y-3">
                {relatedTech.map((tech) =>
                  tech ? (
                    <Link
                      key={tech.slug}
                      href={`/tech/${tech.slug}`}
                      className="block rounded-xl border border-[var(--line)] p-3 transition hover:border-[var(--line-strong)]"
                    >
                      <p className="font-medium">{tech.name}</p>
                      <p className="mt-1 text-xs text-[var(--text-faint)]">{tech.level}</p>
                    </Link>
                  ) : null,
                )}
              </div>
            </div>

            {relatedProjects.length ? (
              <div className="card p-6">
                <h3 className="font-serif text-xl">Same segment</h3>
                <p className="mt-2 text-xs text-[var(--text-faint)]">
                  Other {project.category} products — not the same codebase.
                </p>
                <div className="mt-4 space-y-3">
                  {relatedProjects.map((related) => (
                    <Link
                      key={related.slug}
                      href={`/work/${related.slug}`}
                      className="block text-sm text-[var(--text-muted)] hover:text-[var(--accent)]"
                    >
                      {related.title} →
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            {siblingProducts.length && kind === "work" ? (
              <div className="card p-6">
                <h3 className="font-serif text-xl">Other product lines</h3>
                <p className="mt-2 text-xs text-[var(--text-faint)]">
                  Different problems, different deploy identities.
                </p>
                <div className="mt-4 space-y-3">
                  {siblingProducts.map((related) => (
                    <Link
                      key={related.slug}
                      href={`/work/${related.slug}`}
                      className="block text-sm text-[var(--text-muted)] hover:text-[var(--accent)]"
                    >
                      <span className="text-[var(--text-faint)]">{related.category} · </span>
                      {related.title} →
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="card p-6">
              <h3 className="font-serif text-xl">Want this hybrid on your team?</h3>
              <p className="mt-3 text-sm text-[var(--text-muted)]">
                I ship product features and the CI/CD that keeps them alive — authz, queues, blue-green,
                health gates, ownership.
              </p>
              <div className="mt-5 flex flex-col gap-2">
                <Link href="/#contact" className="btn btn-primary !py-2 text-sm">
                  Start a conversation
                </Link>
                <Link href="/devops" className="btn btn-ghost !py-2 text-sm">
                  Read the DevOps spine
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
