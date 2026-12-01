import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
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
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const relatedTech = project.techSlugs
    .map((techSlug) => getTechnology(techSlug))
    .filter(Boolean);

  const relatedProjects = projects
    .filter((p) => p.slug !== project.slug)
    .filter((p) => p.techSlugs.some((t) => project.techSlugs.includes(t)))
    .slice(0, 3);

  return (
    <article className="section">
      <div className="container-page">
        <Link href="/#work" className="text-sm text-[var(--text-muted)] hover:text-[var(--text)]">
          ← All work
        </Link>

        <div className="mt-6 max-w-3xl">
          <p className="eyebrow">
            {project.org} · {project.period}
          </p>
          <h1 className="display mt-3 text-[clamp(2.4rem,6vw,4rem)]">{project.title}</h1>
          <p className="mt-4 text-xl text-[var(--text-muted)]">{project.tagline}</p>
          <p className="mt-4 leading-relaxed text-[var(--text-muted)]">{project.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="chip !text-[var(--accent)] !border-[rgba(232,194,122,0.35)]">
              {project.status}
            </span>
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

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {project.highlights.map((item) => (
            <div key={item} className="card p-5 text-sm text-[var(--text-muted)]">
              {item}
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-10 prose-portfolio">
            <section>
              <h2 className="font-serif text-3xl text-[var(--text)]">The problem</h2>
              <p className="mt-4">{project.problem}</p>
            </section>

            <section>
              <h2 className="font-serif text-3xl text-[var(--text)]">What I contributed</h2>
              <ul className="mt-4 space-y-3">
                {project.contribution.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-3xl text-[var(--text)]">Impact a recruiter can quote</h2>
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
              <h2 className="font-serif text-3xl text-[var(--text)]">Technical depth</h2>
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

          <aside className="space-y-4">
            <div className="card p-6">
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
                <h3 className="font-serif text-xl">Related work</h3>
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

            <div className="card p-6">
              <h3 className="font-serif text-xl">Want this energy on your team?</h3>
              <p className="mt-3 text-sm text-[var(--text-muted)]">
                I ship the unsexy parts that keep products alive — authz, queues, deploys, evidence, ownership.
              </p>
              <Link href="/#contact" className="btn btn-primary mt-5 !py-2 text-sm">
                Start a conversation
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
