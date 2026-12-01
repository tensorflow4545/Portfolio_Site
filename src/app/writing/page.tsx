import type { Metadata } from "next";
import { articles } from "@/content/articles";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Writing",
  description: "Engineering articles and threads by Anshul Ojha — Lambda, DevOps, APIs, SEO/GEO, automation.",
};

export default function WritingPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Writing archive"
          title="Technical contributions in public."
          description="Deep dives and product notes. Use these as interview signal — I write about failure modes, not Hello World."
        />
        <div className="mt-10 grid gap-4">
          {articles.map((article) => (
            <a
              key={article.slug}
              href={article.href}
              target="_blank"
              rel="noreferrer"
              className="card card-hover p-6"
            >
              <div className="flex flex-wrap gap-2 text-xs uppercase tracking-wider text-[var(--text-faint)]">
                <span>{article.type}</span>
                <span>·</span>
                <span>{article.date}</span>
              </div>
              <h2 className="mt-3 font-serif text-3xl tracking-tight">{article.title}</h2>
              <p className="mt-3 max-w-3xl text-[var(--text-muted)] leading-relaxed">
                {article.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
