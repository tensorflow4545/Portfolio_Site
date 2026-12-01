import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { technologies } from "@/content/technologies";

const LAST_MODIFIED = new Date("2026-12-01T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://anshulojha.dev";
  const staticRoutes = ["", "/about", "/writing", "/devops", "/personal"].map((path) => ({
    url: `${base}${path}`,
    lastModified: LAST_MODIFIED,
  }));

  const work = projects.map((project) => ({
    url: `${base}/work/${project.slug}`,
    lastModified: LAST_MODIFIED,
  }));

  const tech = technologies.map((item) => ({
    url: `${base}/tech/${item.slug}`,
    lastModified: LAST_MODIFIED,
  }));

  return [...staticRoutes, ...work, ...tech];
}
