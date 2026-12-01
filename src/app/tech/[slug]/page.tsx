import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject } from "@/content/projects";
import { getTechnology, technologies } from "@/content/technologies";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return technologies.map((tech) => ({ slug: tech.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tech = getTechnology(slug);
  if (!tech) return {};
  return {
    title: tech.name,
    description: tech.summary,
  };
}

export default async function TechPage({ params }: Props) {
  const { slug } = await params;
  const tech = getTechnology(slug);
  if (!tech) notFound();

  const usedProjects = tech.usedIn.map((projectSlug) => getProject(projectSlug)).filter(Boolean);

  return (
    <article className="section">
      <div className="container-page max-w-4xl">
        <Link href="/#stack" className="text-sm text-[var(--text-muted)] hover:text-[var(--text)]">
          ← All technologies
        </Link>
        <p className="eyebrow mt-6">
          {tech.category} · {tech.level}
        </p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,3.8rem)]">{tech.name}</h1>
        <p className="mt-4 text-lg leading-relaxed text-[var(--text-muted)]">{tech.summary}</p>

        <section className="mt-12">
          <h2 className="font-serif text-3xl">Proof points</h2>
          <ul className="mt-4 space-y-3">
            {tech.proof.map((item) => (
              <li key={item} className="flex gap-3 text-[var(--text-muted)]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-serif text-3xl">Where you can see it</h2>
          <div className="mt-5 grid gap-4">
            {usedProjects.map((project) =>
              project ? (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="card card-hover p-5"
                >
                  <p className="text-xs text-[var(--text-faint)]">
                    {project.category} · {project.org} · {project.period}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl">{project.title}</h3>
                  <p className="mt-2 text-[var(--text-muted)]">{project.tagline}</p>
                  {project.devops ? (
                    <p className="mt-3 text-xs text-[var(--accent)]">{project.devops.method}</p>
                  ) : null}
                </Link>
              ) : null,
            )}
          </div>
        </section>
      </div>
    </article>
  );
}
