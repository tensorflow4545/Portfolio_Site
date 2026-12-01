import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { getPersonalProjects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Personal work",
  description:
    "Products Anshul Ojha builds and owns outside the day job — RouteLint and more founder / side projects.",
};

export default function PersonalPage() {
  const personal = getPersonalProjects();

  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Personal products"
          title="Things I build and own end to end."
          description="Founder and side products outside the day job. RouteLint leads the list — more will land here as they ship."
        />

        <div
          className={`mt-10 ${
            personal.length <= 1
              ? "grid gap-4 grid-cols-1"
              : personal.length === 2
                ? "grid gap-4 md:grid-cols-2"
                : "grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          }`}
        >
          {personal.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4 text-sm">
          <Link href="/#work" className="font-medium text-[var(--accent)]">
            ← Production work on the home page
          </Link>
          <Link href="/#personal" className="text-[var(--text-muted)] hover:text-[var(--text)]">
            Jump to personal on home
          </Link>
        </div>
      </div>
    </section>
  );
}
