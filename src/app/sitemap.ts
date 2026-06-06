import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const indexableRoutes = ["/", "/competitions", "/resources", "/templates", "/privacy", "/terms"] as const;

function siteUrl(path: string) {
  return new URL(path, process.env.NEXT_PUBLIC_SITE_URL ?? site.seoBaseUrl).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  return indexableRoutes.map((route) => ({
    url: siteUrl(route),
    lastModified: new Date("2026-05-30T00:00:00.000Z"),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7
  }));
}
