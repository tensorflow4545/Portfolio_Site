import Link from "next/link";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] py-10">
      <div className="container-page flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-xl">{profile.name}</p>
          <p className="mt-2 max-w-md text-sm text-[var(--text-muted)]">
            {profile.role} at {profile.company}. {profile.websiteNote}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-[var(--text-muted)]">
          <a href={`mailto:${profile.email}`} className="hover:text-[var(--text)]">
            Email
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">
            GitHub
          </a>
          <Link href="/devops" className="hover:text-[var(--text)]">
            DevOps
          </Link>
          <Link href="/personal" className="hover:text-[var(--text)]">
            Personal work
          </Link>
          <Link href="/work/routelint" className="hover:text-[var(--text)]">
            RouteLint
          </Link>
        </div>
      </div>
      <div className="container-page mt-8 text-xs text-[var(--text-faint)]">
        © 2026 {profile.name}. Built to be read slowly by people who hire carefully.
      </div>
    </footer>
  );
}
