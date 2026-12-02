import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { articles } from "@/content/articles";
import { certifications, education, experience } from "@/content/experience";
import { profile } from "@/content/profile";
import {
  getPersonalProjects,
  getWorkCategories,
  getWorkProjects,
} from "@/content/projects";
import { techCategories, technologies } from "@/content/technologies";

function projectGridClass(count: number) {
  if (count <= 1) return "grid gap-4 grid-cols-1";
  if (count === 2) return "grid gap-4 md:grid-cols-2";
  return "grid gap-4 md:grid-cols-2 xl:grid-cols-3";
}

export default function HomePage() {
  const workProjects = getWorkProjects();
  const workCategories = getWorkCategories();
  const personalProjects = getPersonalProjects();

  return (
    <>
      <section className="section grid-fade overflow-hidden">
        <div className="container-page relative">
          <p className="eyebrow rise">SDE · Developer + DevOps · AI · Security tooling</p>
          <h1 className="display rise rise-delay-1 mt-4 max-w-4xl text-[clamp(2.1rem,8vw,4.8rem)]">
            {profile.headline}
          </h1>
          <p className="rise rise-delay-2 mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {profile.subheadline}
          </p>
          <div className="rise rise-delay-3 mt-8 flex flex-wrap gap-3">
            <Link href="/#work" className="btn btn-primary">
              View production work
            </Link>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost">
              Email me
            </a>
            <Link href="/devops" className="btn btn-ghost">
              DevOps spine
            </Link>
            <Link href="/personal" className="btn btn-ghost">
              Personal products
            </Link>
          </div>

          <div className="rise rise-delay-4 mt-10 flex flex-wrap gap-2">
            {profile.focusAreas.map((area) => (
              <span key={area} className="chip">
                {area}
              </span>
            ))}
          </div>

          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="card p-5">
                <p className="font-serif text-3xl text-[var(--accent)]">{stat.value}</p>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--line)]" id="pitch">
        <div className="container-page">
          <SectionHeading
            eyebrow="Positioning"
            title="I am the product. Here is what you are buying."
            description={profile.pitch}
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {profile.offering.map((item) => (
              <div key={item.title} className="card p-6">
                <h3 className="font-serif text-xl">{item.title}</h3>
                <p className="mt-3 text-[var(--text-muted)] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--line)]" id="work">
        <div className="container-page">
          <SectionHeading
            eyebrow="Selected work"
            title="Separate products. Separate deploy stories. One hybrid engineer."
            description="Not one blurry “platform.” Each case study is its own product with features I shipped and the CI/CD I owned — AI voice, B2B/sales, EdTech, and cloud delivery."
          />

          <div className="mt-10 space-y-12">
            {workCategories.map((category) => {
              const categoryProjects = workProjects.filter((p) => p.category === category);
              if (!categoryProjects.length) return null;
              return (
                <div key={category}>
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="text-sm uppercase tracking-[0.16em] text-[var(--text-faint)]">
                        Product segment
                      </p>
                      <h3 className="mt-2 font-serif text-2xl md:text-3xl">{category}</h3>
                      <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
                        {category === "AI & Voice"
                          ? "Intelligent RAG agents and scripted/IVR dialer are separate products — shared telephony DB, different jobs."
                          : category === "B2B & Sales"
                            ? "PACT, WinGrid, and Citrus each have their own modules, domains, and deploy identities."
                            : category === "EdTech Platform"
                              ? "LMS and Admin are distinct desks — not one mega-app with shared tabs."
                              : category === "Cloud Delivery"
                                ? "Online SOT/Catalyst, IAIB dual-image releases, and CloudFront asset delivery."
                                : category === "Institutional"
                                  ? "Public university surface — different class of traffic and stakeholders."
                                  : "Recognition and proof under constraint."}
                      </p>
                    </div>
                    <p className="text-sm text-[var(--text-muted)]">
                      {categoryProjects.length} distinct product
                      {categoryProjects.length === 1 ? "" : "s"}
                    </p>
                  </div>
                  <div className={`mt-5 ${projectGridClass(categoryProjects.length)}`}>
                    {categoryProjects.map((project) => (
                      <ProjectCard key={project.slug} project={project} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <Link href="/devops" className="text-sm font-medium text-[var(--accent)]">
              See the shared AWS CI/CD spine across these products →
            </Link>
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--line)]" id="personal">
        <div className="container-page">
          <SectionHeading
            eyebrow="Personal products"
            title="What I build when I own the whole blast radius."
            description="Founder and side products live here — separate from day-job production work so attention stays on the systems that shipped for real users first."
          />

          <div className={`mt-10 ${projectGridClass(personalProjects.length)}`}>
            {personalProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          <div className="mt-6">
            <Link href="/personal" className="text-sm font-medium text-[var(--accent)]">
              All personal work →
            </Link>
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--line)]" id="writing">
        <div className="container-page">
          <SectionHeading
            eyebrow="Writing"
            title="I write the bugs I actually hit."
            description="Lambda idempotency, pnpm’s store, HTTP QUERY, Playwright flows, SEO vs GEO — articles and threads recruiters can skim for signal."
          />
          <div className="mt-10 grid gap-4">
            {articles.map((article) => (
              <a
                key={article.slug}
                href={article.href}
                target="_blank"
                rel="noreferrer"
                className="card card-hover flex min-w-0 flex-col gap-3 p-5 sm:p-6 md:flex-row md:items-center md:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap gap-2 text-xs text-[var(--text-faint)]">
                    <span className="uppercase tracking-wider">{article.type}</span>
                    <span>·</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl tracking-tight sm:text-2xl">{article.title}</h3>
                  <p className="mt-2 max-w-3xl text-[var(--text-muted)]">{article.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="shrink-0 text-sm font-medium text-[var(--accent)]">Read →</span>
              </a>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/writing" className="text-sm font-medium text-[var(--accent)]">
              All writing in one place →
            </Link>
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--line)]" id="stack">
        <div className="container-page">
          <SectionHeading
            eyebrow="Stack"
            title="Technologies with receipts."
            description="Every technology links to a page that maps where I used it and what I shipped with it — not a logo wall."
          />
          <div className="mt-10 space-y-8">
            {techCategories.map((category) => {
              const items = technologies.filter((t) => t.category === category);
              if (!items.length) return null;
              return (
                <div key={category}>
                  <h3 className="text-sm uppercase tracking-[0.16em] text-[var(--text-faint)]">
                    {category}
                  </h3>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((tech) => (
                      <Link
                        key={tech.slug}
                        href={`/tech/${tech.slug}`}
                        className="card card-hover p-5"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <h4 className="font-medium">{tech.name}</h4>
                          <span className="chip">{tech.level}</span>
                        </div>
                        <p className="mt-3 text-sm text-[var(--text-muted)] line-clamp-3">
                          {tech.summary}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--line)]" id="experience">
        <div className="container-page">
          <SectionHeading
            eyebrow="Experience"
            title="Places this shipped."
            description="EdTech now. Teaching and university web before that. Metrics first."
          />
          <div className="mt-10 space-y-4">
            {experience.map((job) => (
              <article key={`${job.company}-${job.role}`} className="card min-w-0 p-5 sm:p-6 md:p-7">
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0">
                    <h3 className="font-serif text-xl sm:text-2xl">
                      {job.role}
                      {job.current ? (
                        <span className="ml-3 align-middle text-xs font-sans uppercase tracking-wider text-[var(--accent)]">
                          Now
                        </span>
                      ) : null}
                    </h3>
                    <p className="mt-1 text-[var(--text-muted)]">{job.company}</p>
                  </div>
                  <p className="text-sm text-[var(--text-faint)]">
                    {job.period}
                    {job.location ? ` · ${job.location}` : ""}
                  </p>
                </div>
                <ul className="mt-5 space-y-2">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-[var(--text-muted)]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="card p-6">
              <h3 className="font-serif text-xl">Education</h3>
              <ul className="mt-4 space-y-4">
                {education.map((ed) => (
                  <li key={ed.school + ed.detail}>
                    <p className="font-medium">{ed.school}</p>
                    <p className="text-sm text-[var(--text-muted)]">
                      {ed.detail} · {ed.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-6">
              <h3 className="font-serif text-xl">Certifications & recognition</h3>
              <ul className="mt-4 space-y-4">
                {certifications.map((cert) => (
                  <li key={cert.name}>
                    <p className="font-medium">{cert.name}</p>
                    <p className="text-sm text-[var(--text-muted)]">
                      {cert.org} · {cert.year}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--line)]" id="contact">
        <div className="container-page">
          <div className="card overflow-hidden p-6 sm:p-8 md:p-12">
            <p className="eyebrow">Contact</p>
            <h2 className="section-title max-w-3xl">
              Looking for a developer + DevOps hybrid who owns the product until it stays up?
            </h2>
            <p className="mt-3 max-w-2xl text-[var(--text-muted)] leading-relaxed">
              {profile.websiteNote} Prefer email or LinkedIn. Bring a hard problem — AI product, platform
              CI/CD, blue-green releases, or security tooling — and I will show you how I would ship it.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                <span className="sm:hidden">Email me</span>
                <span className="hidden sm:inline">{profile.email}</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
