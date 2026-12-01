import Link from "next/link";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="card card-hover block p-6 md:p-7">
      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-faint)]">
        <span>{project.org}</span>
        <span aria-hidden>·</span>
        <span>{project.period}</span>
        {project.featured ? (
          <span className="chip !border-[rgba(232,194,122,0.35)] !text-[var(--accent)]">Featured</span>
        ) : null}
      </div>
      <h3 className="mt-3 font-serif text-2xl tracking-tight">{project.title}</h3>
      <p className="mt-2 text-[var(--text-muted)]">{project.tagline}</p>
      <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
        {project.highlights.slice(0, 3).map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.slice(0, 6).map((tech) => (
          <span key={tech} className="chip">
            {tech}
          </span>
        ))}
      </div>
      <p className="mt-5 text-sm font-medium text-[var(--accent)]">Read the case study →</p>
    </Link>
  );
}
