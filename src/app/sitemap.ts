import type { MetadataRoute } from "next";
import { locales, getDictionary } from "@/content";
import { siteUrl } from "@/lib/site";

const staticPaths = [
  "",
  "/services",
  "/projects",
  "/about",
  "/publications",
  "/contact",
  "/imprint",
  "/privacy",
  "/ai-disclosure",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: path === "" ? 1 : 0.7,
      });
    }

    const dict = getDictionary(locale);
    for (const project of dict.projects.items) {
      entries.push({
        url: `${siteUrl}/${locale}/projects/${project.slug}`,
        lastModified: new Date(),
        changeFrequency: "yearly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
