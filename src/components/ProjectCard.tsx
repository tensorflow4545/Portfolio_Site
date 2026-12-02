import Link from "next/link";
import type { Project } from "@/content/projects";
import { getProjectKind } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  const kind = getProjectKind(project);

  return (
    <Link
      href={`/work/${project.slug}`}
      className="card card-hover flex h-full min-w-0 flex-col p-5 sm:p-6 md:p-7"
    >
      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-faint)]">
        <span className="chip !border-[rgba(232,194,122,0.35)] !text-[var(--accent)]">
          {project.category}
        </span>
        <span className="min-w-0">{project.org}</span>
        <span aria-hidden>·</span>
        <span>{project.period}</span>
        {kind === "personal" ? (
          <span className="chip !border-[rgba(143,191,159,0.35)] !text-[var(--success)]">
            Personal
          </span>
        ) : null}
        {project.featured && kind === "work" ? (
          <span className="chip !border-[rgba(232,194,122,0.35)] !text-[var(--accent)]">
            Featured
          </span>
        ) : null}
      </div>

      <h3 className="mt-3 font-serif text-xl tracking-tight sm:text-2xl">{project.title}</h3>
      <p className="mt-2 text-[var(--text-muted)]">{project.tagline}</p>
      <p className="mt-2 text-xs text-[var(--text-faint)]">{project.role}</p>

      <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
        {project.highlights.slice(0, 3).map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5">
        <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-faint)]">
          Features shipped
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.features.slice(0, 4).map((feature) => (
            <span key={feature} className="chip !rounded-lg !normal-case tracking-normal">
              {feature.length > 42 ? `${feature.slice(0, 42)}…` : feature}
            </span>
          ))}
        </div>
      </div>

      {project.devops ? (
        <div className="mt-5 rounded-xl border border-[rgba(232,194,122,0.2)] bg-[var(--accent-soft)] px-3 py-2">
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--accent)]">CI/CD</p>
          <p className="mt-1 text-sm text-[var(--text)]">{project.devops.method}</p>
        </div>
      ) : null}

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.slice(0, 5).map((tech) => (
          <span key={tech} className="chip">
            {tech}
          </span>
        ))}
      </div>

      <p className="mt-auto pt-5 text-sm font-medium text-[var(--accent)]">Read the case study →</p>
    </Link>
  );
}
