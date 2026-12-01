import Link from "next/link";
import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: profile.pitch,
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container-page max-w-3xl">
        <p className="eyebrow">About</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,3.8rem)]">
          Developer who ships. DevOps who keeps it up.
        </h1>
        <div className="prose-portfolio mt-8">
          {profile.aboutLong.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {profile.offering.map((item) => (
            <div key={item.title} className="card p-5">
              <h2 className="font-serif text-xl">{item.title}</h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/#work" className="btn btn-primary">
            See the work
          </Link>
          <Link href="/personal" className="btn btn-ghost">
            Personal products
          </Link>
          <Link href="/devops" className="btn btn-ghost">
            DevOps spine
          </Link>
          <Link href="/work/routelint" className="btn btn-ghost">
            RouteLint case study
          </Link>
          <a href={`mailto:${profile.email}`} className="btn btn-ghost">
            Email
          </a>
        </div>
      </div>
    </section>
  );
}
