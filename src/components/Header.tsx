import Link from "next/link";
import { profile } from "@/content/profile";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/personal", label: "Personal" },
  { href: "/#writing", label: "Writing" },
  { href: "/#stack", label: "Stack" },
  { href: "/devops", label: "DevOps" },
  { href: "/#experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="nav-blur sticky top-0 z-50">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-serif text-lg tracking-tight">
          {profile.name}
          <span className="ml-2 hidden text-sm text-[var(--text-faint)] sm:inline">
            / SDE-1
          </span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm text-[var(--text-muted)] md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[var(--text)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <a href={`mailto:${profile.email}`} className="btn btn-primary text-sm !py-2 !px-4">
          Hire me
        </a>
      </div>
    </header>
  );
}
