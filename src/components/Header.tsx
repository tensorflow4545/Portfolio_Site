"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="nav-blur sticky top-0 z-50">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Link
          href="/"
          className="min-w-0 truncate font-serif text-base tracking-tight sm:text-lg"
          onClick={() => setOpen(false)}
        >
          {profile.name}
          <span className="ml-2 hidden text-sm text-[var(--text-faint)] sm:inline">
            / SDE-1
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm text-[var(--text-muted)] lg:flex">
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

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`mailto:${profile.email}`}
            className="btn btn-primary hidden text-sm !py-2 !px-4 sm:inline-flex"
          >
            Hire me
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-strong)] text-[var(--text)] transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="flex w-4 flex-col gap-1.5" aria-hidden>
              <span
                className={`h-0.5 w-full rounded-full bg-current transition ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full rounded-full bg-current transition ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full rounded-full bg-current transition ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-[var(--line)] bg-[rgba(12,11,9,0.96)] lg:hidden"
        >
          <nav className="container-page flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-3 text-[var(--text-muted)] transition hover:bg-[var(--bg-soft)] hover:text-[var(--text)]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="btn btn-primary mt-3"
              onClick={() => setOpen(false)}
            >
              Hire me
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
